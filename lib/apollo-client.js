import { ApolloClient, HttpLink, InMemoryCache, ServerError, ServerParseError } from "@apollo/client";

const uri = process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT;

/**
 * How long one WordPress GraphQL request may take before it is abandoned.
 * Without a limit, a slow or stuck CMS left page renders waiting forever, and
 * every request queued behind them: on 2026-12-09 that took the site down from
 * 01:30 to 09:15 IST (Cloudflare 524 Origin Time-out) until the app restarted.
 */
export const CMS_TIMEOUT_MS = 15_000;

function fetchWithTimeout(input, init = {}) {
  const timeout = AbortSignal.timeout(CMS_TIMEOUT_MS);
  const signal = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
  return fetch(input, { ...init, signal });
}

const client = new ApolloClient({
  ssrMode: true,
  link: new HttpLink({
    uri: uri || "https://example.invalid/graphql",
    fetch: fetchWithTimeout,
  }),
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
