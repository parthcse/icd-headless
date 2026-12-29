import { getYoastSchemaByUri } from "@/lib/seo";
import { withArticle } from "@/lib/article-schema";
import { buildPageGraph } from "@/lib/page-graph";

/**
 * Injects the page's Yoast SEO JSON-LD (@graph), fetched from WordPress by URI.
 * Async server component — drop `<YoastSchema uri="/about-us/" />` into a page.
 * Renders nothing if the schema can't be fetched. Blog posts pass `article`, their
 * BlogPosting node, which replaces Yoast's Article in the graph. `page`
 * (see lib/page-graph.js) is used when WordPress does not know the URL.
 */
export default async function YoastSchema({ uri, article, page }) {
  const yoast = (await getYoastSchemaByUri(uri)) || (page ? JSON.stringify(buildPageGraph({ uri, ...page })) : "");
  const raw = article ? withArticle(yoast, article) : yoast;
  if (!raw) return null;
  // Guard against a stray "</script>" in any field breaking out of the tag.
  const safe = raw.replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safe }} />;
}
