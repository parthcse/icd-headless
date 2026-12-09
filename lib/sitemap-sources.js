import client from "@/lib/apollo-client";
import { SERVICES_SLUGS } from "@/lib/services";
import { NOINDEX_PATHS } from "@/lib/seo";
import { GONE_PATHS } from "@/lib/gone.mjs";
import { isRedirectSource } from "@/lib/redirects.mjs";
import manifest from "@/lib/sitemap-manifest.json";
import {
  SITEMAP_AUTHORS_QUERY,
  SITEMAP_CASE_STUDIES_QUERY,
  SITEMAP_CATEGORIES_QUERY,
  SITEMAP_PERSONNEL_QUERY,
  SITEMAP_PORTFOLIOS_QUERY,
  SITEMAP_POSTS_QUERY,
  SITEMAP_WP_PAGES_QUERY,
} from "@/graphql/sitemapQueries";

/**
 * The data behind our own XML sitemaps.
 *
 * REPLACES THE YOAST SITEMAP. Yoast could only list what exists in WordPress,
 * which left two holes the SEO team kept running into:
 *
 *  1. Pages the frontend builds from data files (lib/services/**) have no
 *     WordPress post, so they never appeared — eight pages were missing when
 *     this was written, including every blinds/curtains guide.
 *  2. <lastmod> only moved when a WordPress post was saved. Content that lives
 *     in the repo could change on every deploy without the sitemap noticing,
 *     and a few WordPress pages that now 301 elsewhere were still being listed
 *     as crawlable URLs.
 *
 * Here the FRONTEND is the source of truth for which URLs exist:
 *  • page URLs come from lib/sitemap-manifest.json (built from app/ and the
 *    lib/services registry — see scripts/build-sitemap-manifest.mjs),
 *  • posts / case studies / portfolio / team come from WPGraphQL, so adding one
 *    in WordPress puts it in the sitemap within the hour with no deploy,
 *  • <lastmod> is the later of the source file's commit date and the matching
 *    WordPress entry's `modifiedGmt`, so both a code change and a CMS-only edit
 *    move the date.
 *
 * The sub-sitemap filenames deliberately match Yoast's (post-sitemap.xml,
 * page-sitemap.xml, …) so the URLs already submitted in Search Console keep
 * working — only their contents get fixed.
 */

const SITE = "https://www.icecubedigital.com";

/**
 * Hosts that must always publish the canonical www origin, whichever spelling
 * the request arrived on. Everything else (Vercel previews, localhost, any
 * future staging host) publishes its own origin — see originFor().
 */
const CANONICAL_HOSTS = new Set(["icecubedigital.com", "www.icecubedigital.com"]);

/**
 * The origin to write into <loc>, taken from the request.
 *
 * A sitemap may only list URLs on its own host (sitemaps.org), so a preview
 * deployment serving www.icecubedigital.com URLs is both wrong and useless for
 * testing — you cannot click an entry and see the build you just pushed. Taking
 * the origin from the request means localhost lists localhost URLs, a Vercel
 * preview lists that preview's URLs, and production lists the live site.
 *
 * Production is the one exception: a request that reaches the apex host still
 * publishes "https://www.icecubedigital.com", because that is what the pages'
 * own <link rel="canonical"> says and a sitemap must agree with the canonical.
 *
 * x-forwarded-* come first: behind Cloudflare and Vercel the Host header can be
 * the internal hostname, and the proxy records the public one here.
 */
export function originFor(request) {
  const headers = request?.headers;
  const forwardedHost = headers?.get("x-forwarded-host");
  const host = (forwardedHost || headers?.get("host") || "").split(",")[0].trim();
  if (!host) return SITE;

  const bare = host.replace(/:\d+$/, "").toLowerCase();
  if (CANONICAL_HOSTS.has(bare)) return SITE;

  // localhost keeps http; anything else is https (Vercel and cPanel are TLS-only).
  const forwardedProto = headers?.get("x-forwarded-proto")?.split(",")[0].trim();
  const proto = forwardedProto || (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(bare) ? "http" : "https");
  return `${proto}://${host}`;
}

/**
 * Post-category archives (/blog/category/<slug>/). Yoast never listed these;
 * publishing them was a deliberate call, taken on 2026-10-15 — they are real
 * topic hubs (SEO 122 posts, eCommerce 97, Shopify 51 …), all returning 200.
 * Set to false to pull them back out; category-sitemap.xml then 404s and drops
 * out of the index. Thin or junk terms are filtered by SKIP_CATEGORIES below.
 */
export const SITEMAP_INCLUDE_CATEGORIES = true;

/**
 * Page URLs owned by a per-type sitemap below, so page-sitemap.xml doesn't list
 * them twice. Anything DEEPER than these archive roots belongs to its own
 * sitemap — e.g. the hand-built /case-studies/mahesh-eng-works/ page comes from
 * case-studies-sitemap.xml, while /case-studies/ itself stays a page.
 */
const TYPE_OWNED_PREFIXES = ["/blog/", "/case-studies/", "/portfolio/", "/team/"];

function isTypeOwned(url) {
  return TYPE_OWNED_PREFIXES.some((p) => url.startsWith(p) && url.length > p.length);
}

/** WPGraphQL returns "2026-10-15T10:13:11" with no zone; it is always UTC. */
function toLastmod(modifiedGmt) {
  if (!modifiedGmt) return null;
  return /[Zz]|[+-]\d{2}:?\d{2}$/.test(modifiedGmt) ? modifiedGmt : `${modifiedGmt}+00:00`;
}

/** Later of two dates, either of which may be missing. */
function newer(a, b) {
  if (!a) return b || null;
  if (!b) return a;
  return new Date(a) >= new Date(b) ? a : b;
}

const xmlEscape = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/**
 * One GraphQL query, retried on a transient upstream failure.
 *
 * Cloudflare sits in front of the CMS and occasionally answers 520 ("origin
 * returned something unparseable") under load — observed while building these
 * sitemaps. Without a retry that single blip takes a whole sitemap down to 503.
 * Two short retries turn it into a slightly slower response instead; a genuine
 * outage still fails, which is what we want.
 */
async function queryWithRetry(options, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await client.query({ ...options, fetchPolicy: "no-cache" });
    } catch (err) {
      lastError = err;
      if (attempt < attempts) {
        console.warn(`[sitemap] GraphQL attempt ${attempt}/${attempts} failed (${err?.message || err}) — retrying`);
        await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
      }
    }
  }
  throw lastError;
}

/**
 * Pages through a connection 100 nodes at a time (WPGraphQL's `first` ceiling).
 * Errors are deliberately NOT swallowed once the retries are spent: the route
 * must fail loudly rather than publish a sitemap that silently lost 400 posts —
 * Google then keeps the copy it already has and retries later. The hop cap is a
 * guard against a server that reports hasNextPage forever.
 */
async function fetchAllNodes(query, pick) {
  const nodes = [];
  let after = null;
  for (let page = 0; page < 50; page++) {
    const { data } = await queryWithRetry({ query, variables: { after } });
    const conn = pick(data);
    nodes.push(...(conn?.nodes ?? []));
    if (!conn?.pageInfo?.hasNextPage || !conn.pageInfo.endCursor) break;
    after = conn.pageInfo.endCursor;
  }
  return nodes;
}

function assertConfigured() {
  if (!process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT) {
    throw new Error("NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT is not set — refusing to emit an empty sitemap");
  }
}

/** Sort newest-first so the most recently touched URLs lead each sitemap. */
function byNewest(a, b) {
  if (!a.lastmod) return 1;
  if (!b.lastmod) return -1;
  return new Date(b.lastmod) - new Date(a.lastmod);
}

/**
 * Final gate every sitemap entry passes through: a sitemap may contain only
 * canonical, crawlable URLs.
 *
 * Drops anything the frontend 301s away (lib/redirects.mjs), marks noindex, or
 * serves as 410 Gone (lib/gone.mjs).
 * This is not theoretical — WordPress still publishes the superseded versions of
 * two rewritten blog posts, so their old slugs come back from GraphQL even
 * though the live site redirects them. Yoast listed those, plus two pages that
 * now 301; filtering here means it cannot happen again whatever lands in the
 * CMS or the redirect table.
 */
function toEntry({ path, lastmod }) {
  if (NOINDEX_PATHS.has(path) || GONE_PATHS.has(path) || isRedirectSource(path)) return null;
  // Path only — the origin is attached when the XML is rendered, so the same
  // entry list serves localhost, a preview deployment and production.
  return { path, lastmod: lastmod ?? null };
}

function toEntries(items) {
  return items.map(toEntry).filter(Boolean).sort(byNewest);
}

/**
 * Page URLs: every route the frontend actually serves.
 *
 * The manifest is authoritative for WHICH URLs exist. WordPress is consulted
 * only for dates — a WP page that no longer has a matching route (the ones that
 * now 301 elsewhere) contributes nothing and is therefore dropped, which is how
 * redirects stop appearing in the sitemap.
 */
export async function getPageEntries() {
  assertConfigured();
  const wpPages = await fetchAllNodes(SITEMAP_WP_PAGES_QUERY, (d) => d?.pages);
  const wpModified = new Map(wpPages.filter((n) => n?.uri).map((n) => [n.uri, toLastmod(n.modifiedGmt)]));

  // Belt and braces: the registry is the live list of data-file pages, so a slug
  // added without rebuilding the manifest still gets into the sitemap (dateless).
  const urls = new Map(Object.entries(manifest.routes).map(([url, r]) => [url, r.lastmod ?? null]));
  for (const slug of SERVICES_SLUGS) if (!urls.has(`/${slug}/`)) urls.set(`/${slug}/`, null);

  return toEntries(
    [...urls]
      .filter(([url]) => !isTypeOwned(url))
      .map(([url, lastmod]) => ({ path: url, lastmod: newer(lastmod, wpModified.get(url)) }))
  );
}

export async function getPostEntries() {
  assertConfigured();
  const nodes = await fetchAllNodes(SITEMAP_POSTS_QUERY, (d) => d?.posts);
  return toEntries(
    nodes.filter((n) => n?.slug).map((n) => ({ path: `/blog/${n.slug}/`, lastmod: toLastmod(n.modifiedGmt) }))
  );
}

export async function getCaseStudyEntries() {
  assertConfigured();
  const nodes = await fetchAllNodes(SITEMAP_CASE_STUDIES_QUERY, (d) => d?.caseStudies);
  return toEntries(
    nodes.filter((n) => n?.slug).map((n) => ({ path: `/case-studies/${n.slug}/`, lastmod: toLastmod(n.modifiedGmt) }))
  );
}

export async function getPortfolioEntries() {
  assertConfigured();
  const nodes = await fetchAllNodes(SITEMAP_PORTFOLIOS_QUERY, (d) => d?.portfolios);
  return toEntries(
    nodes.filter((n) => n?.slug).map((n) => ({ path: `/portfolio/${n.slug}/`, lastmod: toLastmod(n.modifiedGmt) }))
  );
}

export async function getPersonnelEntries() {
  assertConfigured();
  const nodes = await fetchAllNodes(SITEMAP_PERSONNEL_QUERY, (d) => d?.allPersonnel);
  return toEntries(
    nodes.filter((n) => n?.slug).map((n) => ({ path: `/team/${n.slug}/`, lastmod: toLastmod(n.modifiedGmt) }))
  );
}

/** Author archives carry no date of their own — Yoast listed them without one too. */
export async function getAuthorEntries() {
  assertConfigured();
  const { data } = await queryWithRetry({ query: SITEMAP_AUTHORS_QUERY });
  return toEntries(
    (data?.users?.nodes ?? []).filter((n) => n?.slug).map((n) => ({ path: `/blog/author/${n.slug}/`, lastmod: null }))
  );
}

/**
 * Category archives to leave out even when categories are switched on.
 * "uncategorized" is WordPress's catch-all and holds one stray post; a term
 * nobody chose is not a page worth sending Google.
 */
const SKIP_CATEGORIES = new Set(["uncategorized"]);

export async function getCategoryEntries() {
  assertConfigured();
  const nodes = await fetchAllNodes(SITEMAP_CATEGORIES_QUERY, (d) => d?.categories);
  return toEntries(
    nodes
      .filter((n) => n?.slug && n.count > 0 && !SKIP_CATEGORIES.has(n.slug))
      // Flat single-segment URL: WPGraphQL reports child terms as nested paths
      // ("/blog/category/web-development/node-js/"), which the frontend 404s.
      .map((n) => ({ path: `/blog/category/${n.slug}/`, lastmod: null }))
  );
}

/**
 * Sub-sitemaps, in the order they appear in the index. `name` is both the public
 * filename and the route folder under app/.
 */
export const SITEMAPS = [
  { name: "post-sitemap.xml", load: getPostEntries },
  { name: "page-sitemap.xml", load: getPageEntries },
  { name: "personnel-sitemap.xml", load: getPersonnelEntries },
  { name: "portfolio-sitemap.xml", load: getPortfolioEntries },
  { name: "case-studies-sitemap.xml", load: getCaseStudyEntries },
  { name: "author-sitemap.xml", load: getAuthorEntries },
  ...(SITEMAP_INCLUDE_CATEGORIES ? [{ name: "category-sitemap.xml", load: getCategoryEntries }] : []),
];

/**
 * <?xml-stylesheet?> → our own copy in /public.
 *
 * Root-relative, NOT an absolute URL: browsers refuse to apply a stylesheet
 * from another origin, so hardcoding the www host blanked the styled view on
 * localhost and on any preview host. A leading-slash path resolves against
 * whatever origin served the XML, so it works everywhere. (This is the same
 * same-origin rule that forced the old setup to proxy Yoast's .xsl off the CMS.)
 */
const STYLESHEET = `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>`;

export function buildUrlset(entries, origin = SITE) {
  const urls = entries
    .map(({ path, lastmod }) => `\t<url>\n\t\t<loc>${xmlEscape(origin + path)}</loc>${lastmod ? `\n\t\t<lastmod>${xmlEscape(lastmod)}</lastmod>` : ""}\n\t</url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
${STYLESHEET}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

/**
 * The index's own <lastmod> per sub-sitemap is the newest entry inside it, which
 * is what tells a crawler which sub-sitemap is worth re-fetching.
 */
export function buildSitemapIndex(sitemaps, origin = SITE) {
  const items = sitemaps
    .map(({ name, lastmod }) => `\t<sitemap>\n\t\t<loc>${xmlEscape(`${origin}/${name}`)}</loc>${lastmod ? `\n\t\t<lastmod>${xmlEscape(lastmod)}</lastmod>` : ""}\n\t</sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
${STYLESHEET}
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>
`;
}

/**
 * In-process cache for sitemap data, shared by the index and the sub-sitemaps.
 *
 * Cloudflare does not cache XML by default, so the s-maxage below never took
 * effect: every crawler hit rebuilt the sitemaps from WPGraphQL, about 7 s for
 * the index (it loads all seven) and 3 s for the post sitemap. Now each
 * sitemap's entries are kept for an hour; for the next 24 hours the old copy is
 * served at once while a fresh one loads in the background. Only non-empty
 * results are stored, so a failed load never replaces good data. Kept on
 * globalThis so every route bundle shares one copy.
 */
const SITEMAP_FRESH_MS = 60 * 60 * 1000;
const SITEMAP_STALE_MS = 24 * 60 * 60 * 1000;
const SITEMAP_RETRY_MS = 5 * 60 * 1000;
const sitemapCache = (globalThis.__icdSitemapCache ??= new Map());

function refreshSitemap(key, load) {
  const slot = sitemapCache.get(key) ?? {};
  sitemapCache.set(key, slot);
  if (slot.inflight) return slot.inflight;
  slot.inflight = (async () => {
    try {
      const entries = await load();
      if (!entries.length) throw new Error("no URLs resolved");
      slot.entries = entries;
      slot.at = Date.now();
      slot.failedAt = 0;
      return entries;
    } catch (err) {
      slot.failedAt = Date.now();
      throw err;
    } finally {
      slot.inflight = null;
    }
  })();
  return slot.inflight;
}

/** A sitemap's entries, from the cache when it has a usable copy. Throws if none can be loaded. */
export async function loadSitemapEntries(load) {
  const key = SITEMAPS.find((s) => s.load === load)?.name ?? load;
  const slot = sitemapCache.get(key);
  const age = slot?.entries ? Date.now() - slot.at : Infinity;
  if (age < SITEMAP_FRESH_MS) return slot.entries;
  if (age < SITEMAP_STALE_MS) {
    if (!slot.inflight && Date.now() - (slot.failedAt || 0) > SITEMAP_RETRY_MS) {
      refreshSitemap(key, load).catch((err) =>
        console.warn(`[sitemap] background refresh of ${typeof key === "string" ? key : "sitemap"} failed:`, err?.message || err)
      );
    }
    return slot.entries;
  }
  return refreshSitemap(key, load);
}

/**
 * Browsers may keep a sitemap for 10 minutes; s-maxage only matters if a
 * Cloudflare Cache Rule ever caches XML. The real caching is in-process above,
 * so crawler traffic never waits on WPGraphQL twice in a row. These routes are
 * force-dynamic rather than prerendered on purpose: a build that cannot reach
 * the CMS (it has happened — Cloudflare once challenged the build IP) would
 * otherwise bake an empty sitemap into the deployment.
 */
export const SITEMAP_HEADERS = {
  "content-type": "application/xml; charset=UTF-8",
  "cache-control": "public, max-age=600, s-maxage=3600, stale-while-revalidate=86400",
};

/**
 * Builds the GET handler for one sub-sitemap route.
 *
 * A failed or empty result answers 503 + no-store instead of 200 with a short
 * sitemap. That matters: Google treats a successful fetch as the truth and would
 * drop every URL that went missing, whereas after a 503 it keeps the copy it has
 * and comes back later. Nothing — browser, Cloudflare or crawler — caches it.
 */
export function sitemapRoute(load) {
  return async function GET(request) {
    try {
      const entries = await loadSitemapEntries(load);
      return new Response(buildUrlset(entries, originFor(request)), { headers: SITEMAP_HEADERS });
    } catch (err) {
      console.error("[sitemap] generation failed:", err?.message || err);
      return new Response("Sitemap temporarily unavailable", {
        status: 503,
        headers: { "content-type": "text/plain; charset=UTF-8", "cache-control": "no-store" },
      });
    }
  };
}
