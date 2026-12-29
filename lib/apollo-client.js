import dns from "node:dns";
import net from "node:net";
import { ApolloClient, ApolloLink, HttpLink, InMemoryCache, ServerError, ServerParseError } from "@apollo/client";
import { map } from "rxjs";
import { Agent, fetch as undiciFetch } from "undici";
import { latinize } from "./latin";

const uri = process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT;

/**
 * How long one WordPress GraphQL request may take before it is abandoned.
 * Without a limit, a slow or stuck CMS left page renders waiting forever, and
 * every request queued behind them: on 2026-12-09 that took the site down from
 * 01:30 to 09:15 IST (Cloudflare 524 Origin Time-out) until the app restarted.
 */
export const CMS_TIMEOUT_MS = 15_000;

/**
 * Direct route to WordPress. The CMS runs on the same server as this app, but
 * its DNS record is proxied by Cloudflare, so every query used to leave the
 * server, pass Cloudflare's security checks, and come back. When the server
 * env sets CMS_ORIGIN_IP (the server's own IP, the one Cloudflare's DNS record
 * points to), the CMS hostname is connected
 * straight to that IP instead. HTTPS is unchanged: the request still names
 * the CMS host and the certificate is still verified against it. Unset, or if
 * the direct connection fails, queries go through Cloudflare as before.
 */
const CMS_ORIGIN_IP = process.env.CMS_ORIGIN_IP?.trim() || "";
const cmsHost = (() => {
  try {
    return new URL(uri).hostname;
  } catch {
    return "";
  }
})();

const directAgent =
  CMS_ORIGIN_IP && cmsHost && net.isIP(CMS_ORIGIN_IP)
    ? new Agent({
        connect: {
          lookup(hostname, options, callback) {
            if (hostname !== cmsHost) return dns.lookup(hostname, options, callback);
            const family = net.isIP(CMS_ORIGIN_IP);
            if (options?.all) return callback(null, [{ address: CMS_ORIGIN_IP, family }]);
            return callback(null, CMS_ORIGIN_IP, family);
          },
        },
      })
    : null;

let lastFallbackLog = 0;

export async function fetchWithTimeout(input, init = {}) {
  const timeout = AbortSignal.timeout(CMS_TIMEOUT_MS);
  const signal = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
  if (directAgent) {
    try {
      return await undiciFetch(input, { ...init, signal, dispatcher: directAgent });
    } catch (err) {
      // Out of time: don't start a second attempt, report the timeout.
      if (signal.aborted) throw err;
      // Connection to the origin IP failed: retry through Cloudflare within
      // the same time budget. Logged at most every 10 minutes.
      if (Date.now() - lastFallbackLog > 600_000) {
        lastFallbackLog = Date.now();
        console.warn(`[cms] direct connection to ${CMS_ORIGIN_IP} failed (${err.cause?.code || err.message}); using Cloudflare.`);
      }
    }
  }
  return fetch(input, { ...init, signal });
}

/**
 * Waits before each retry of a failed CMS request, during `next build` only.
 * A build asks the CMS for hundreds of pages at once. On 2026-12-29 it stopped
 * answering part-way, and 60 case study / portfolio pages were built as 404s and
 * others without their SEO data. Static pages keep such a result until the next
 * build, so a build has to wait for the CMS instead of giving up at once.
 */
const BUILD_RETRY_WAITS_MS = [1_000, 3_000, 7_000, 15_000];

/**
 * The live site tries a failed CMS request once more, so one dropped connection does
 * not leave a page without its SEO data until the cache expires. Only for requests
 * that failed QUICKLY: retrying slow ones would pile up work on a struggling CMS.
 */
const QUICK_FAILURE_MS = 3_000;

async function fetchWithOneRetry(input, init) {
  const started = Date.now();
  const canRetry = () => Date.now() - started < QUICK_FAILURE_MS && !init?.signal?.aborted;
  try {
    const res = await fetchWithTimeout(input, init);
    if (res.status < 500 || !canRetry()) return res;
    await res.body?.cancel();
  } catch (err) {
    if (!canRetry()) throw err;
  }
  await new Promise((resolve) => setTimeout(resolve, 400));
  return fetchWithTimeout(input, init);
}

async function cmsFetch(input, init) {
  if (process.env.NEXT_PHASE !== "phase-production-build") return fetchWithOneRetry(input, init);
  for (let attempt = 0; ; attempt++) {
    let problem;
    try {
      const res = await fetchWithTimeout(input, init);
      // A Cloudflare challenge or a PHP error page answers with HTML, not JSON.
      if (res.ok && /json/i.test(res.headers.get("content-type") || "")) return res;
      problem = `HTTP ${res.status}`;
      if (attempt >= BUILD_RETRY_WAITS_MS.length) {
        console.error(`[cms] BUILD: request failed after ${attempt + 1} tries (${problem}). Some pages may be incomplete: build again.`);
        return res;
      }
      await res.body?.cancel();
    } catch (err) {
      problem = err.cause?.code || err.message;
      if (init?.signal?.aborted) throw err;
      if (attempt >= BUILD_RETRY_WAITS_MS.length) {
        console.error(`[cms] BUILD: request failed after ${attempt + 1} tries (${problem}). Some pages may be incomplete: build again.`);
        throw err;
      }
    }
    await new Promise((resolve) => setTimeout(resolve, BUILD_RETRY_WAITS_MS[attempt]));
  }
}

const latinLink = new ApolloLink((operation, forward) =>
  forward(operation).pipe(map((result) => ({ ...result, data: latinize(result.data) })))
);

const client = new ApolloClient({
  ssrMode: true,
  link: latinLink.concat(
    new HttpLink({
      uri: uri || "https://example.invalid/graphql",
      fetch: cmsFetch,
    })
  ),
  cache: new InMemoryCache(),
  // One client serves every request for the life of the server process. With
  // Apollo's default "cache-first" it kept every result in memory forever, so
  // memory grew for hours, and pages that revalidate every 10 minutes kept
  // getting the same stale WordPress data until a restart. Next's ISR already
  // caches the rendered pages, so Apollo's cache is skipped entirely.
  defaultOptions: {
    query: { fetchPolicy: "no-cache" },
    watchQuery: { fetchPolicy: "no-cache" },
  },
});

/**
 * True when a query failed because WordPress could not be reached (timeout,
 * network failure, an HTTP error status, or a non-JSON reply such as a
 * Cloudflare challenge page), as opposed to WordPress answering normally.
 *
 * Fetchers whose empty result makes a page call notFound() rethrow these
 * errors. A page that then fails to revalidate keeps serving its last good
 * copy, instead of being cached as a 404 because the CMS was briefly down.
 */
export function isCmsUnavailable(err) {
  if (!err) return false;
  if (err.name === "TimeoutError" || err.name === "AbortError") return true;
  if (ServerError.is(err) || ServerParseError.is(err)) return true;
  // Node's fetch reports DNS failures, refused connections and resets this way.
  return err instanceof TypeError && err.message === "fetch failed";
}

/**
 * For a fetcher's catch block: rethrow when WordPress was unreachable, so the
 * page keeps its last good copy. Not during `next build`: there a CMS hiccup
 * still yields the empty result, as before, rather than failing the deploy.
 */
export function rethrowIfCmsUnavailable(err) {
  if (process.env.NEXT_PHASE === "phase-production-build") return;
  if (isCmsUnavailable(err)) throw err;
}

export default client;
