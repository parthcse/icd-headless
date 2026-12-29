import { SITE_URL } from "@/lib/site-schema";
import { canonicalUrl } from "@/lib/seo";

/**
 * WebPage (or CollectionPage / ProfilePage) + BreadcrumbList for pages that have no
 * Yoast data (schema audit, issue NW).
 * @param {object} page
 * @param {string} page.uri - "/blog/category/seo/"
 * @param {string} page.name - the page's <title>
 * @param {string} [page.description]
 * @param {string} [page.type]
 * @param {Array<[string, string?]>} page.crumbs - [label, uri] after Home; the last one is this page
 * @param {object} [page.mainEntity] - full node, e.g. the Person of a ProfilePage
 */
export function buildPageGraph({ uri, name, description, type = "WebPage", crumbs, mainEntity }) {
  const url = canonicalUrl(uri);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": url,
        url,
        name,
        ...(description && { description }),
        isPartOf: { "@id": `${SITE_URL}/#website` },
        ...(mainEntity && { mainEntity: { "@id": mainEntity["@id"] } }),
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      ...(mainEntity ? [mainEntity] : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [["Home", "/"], ...crumbs].map(([label, crumbUri = uri], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: label,
          item: canonicalUrl(crumbUri),
        })),
      },
    ],
  };
}
