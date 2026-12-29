import { ORGANIZATION_ID } from "@/lib/site-schema";
import { canonicalUrl } from "@/lib/seo";
import { htmlToText } from "@/lib/faq-schema";

/**
 * BlogPosting JSON-LD for every blog post, built from the post itself: H1, visible
 * byline, dates and featured image (schema audit, 9.9). Nothing has to be added in
 * WordPress. Hand-written BlogPosting blocks in the post content are taken out, because
 * they carried old headlines, authors, URLs and dates.
 */

const LD_JSON = /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi;
const IS_ARTICLE = /"@type"\s*:\s*\[?\s*"(BlogPosting|(News|Tech)?Article)"/;

// Author slug in WordPress -> /team/<slug>/ profile, whose #person id is shared with the
// Organization's founders.
const TEAM_SLUG = { bhavin: "bhavin-m", parth: "parth-p", nitin: "nitin-d" };

const isValidJson = (text) => {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
};

/** Post content without pasted article markup, or JSON-LD too broken to be read at all. */
export function stripStoredArticleSchema(html) {
  return String(html || "").replace(LD_JSON, (script, body) =>
    IS_ARTICLE.test(body) || !isValidJson(body) ? "" : script
  );
}

// The byline as shown on the page. A post without a named person is by the company.
export function buildAuthor(node) {
  const name = htmlToText(node?.name);
  if (!name || /^admin$/i.test(name)) {
    return { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Icecube Digital", url: canonicalUrl("/") };
  }
  const team = TEAM_SLUG[node.slug];
  return {
    "@type": "Person",
    ...(team && { "@id": `${canonicalUrl(`/team/${team}/`)}#person` }),
    name,
    ...(node.slug && { url: canonicalUrl(`/blog/author/${node.slug}/`) }),
    worksFor: { "@id": ORGANIZATION_ID },
  };
}

// WPGraphQL's GMT dates come without a timezone.
const gmt = (date) => (date ? `${date}+00:00` : undefined);

/** BlogPosting node for a post from getBlogPost(). */
export function buildArticleSchema(post, slug) {
  const url = canonicalUrl(`/blog/${slug}/`);
  const image = post.featuredImage?.node?.sourceUrl;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: htmlToText(post.title),
    ...(image && { image }),
    datePublished: gmt(post.dateGmt),
    dateModified: gmt(post.modifiedGmt || post.dateGmt),
    mainEntityOfPage: { "@id": url },
    author: buildAuthor(post.author?.node),
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/**
 * Puts the BlogPosting into the page's Yoast graph, in place of Yoast's own Article
 * (same @id) and its author Person, whose id nothing else on the site uses.
 */
export function withArticle(rawYoast, article) {
  let graph = [];
  try {
    graph = JSON.parse(rawYoast)["@graph"] || [];
  } catch {
    /* no Yoast data: the BlogPosting stands alone */
  }
  const typeIs = (node, pattern) => [].concat(node["@type"]).some((type) => pattern.test(type));
  const nodes = graph.filter((node) => !typeIs(node, /^(BlogPosting|(News|Tech)?Article|Person)$/));

  const page = nodes.find((node) => typeIs(node, /^WebPage$/));
  if (page?.author) {
    if (article.author["@id"]) page.author = { "@id": article.author["@id"] };
    else delete page.author;
  }
  const description = page?.description;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [...nodes, { ...article, ...(description && { description }) }],
  });
}
