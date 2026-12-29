import { ORGANIZATION_ID } from "@/lib/site-schema";
import { canonicalUrl } from "@/lib/seo";
import { buildPageGraph } from "@/lib/page-graph";

// The CMS writes some roles as "Lead, Digital Marketing".
const jobTitle = (role) => role.replace(/^Lead,\s*(.+)$/, "$1 Lead");

/**
 * ProfilePage + Person + BreadcrumbList for /team/<slug>/, built from the profile the
 * page shows (schema audit, 9.8). The Person's @id is the one the Organization's
 * founders and the blog authors point to.
 * @param {object} member - from getTeamMember()
 * @param {{ title: string, description: string }} meta - the page's own metadata
 */
export function buildTeamSchema(member, { title, description }) {
  const url = canonicalUrl(member.href);
  return buildPageGraph({
    type: "ProfilePage",
    uri: member.href,
    name: title,
    description,
    crumbs: [[member.name]],
    mainEntity: {
      "@type": "Person",
      "@id": `${url}#person`,
      name: member.name,
      ...(member.role && { jobTitle: jobTitle(member.role) }),
      url,
      ...(member.img && { image: member.img }),
      worksFor: { "@id": ORGANIZATION_ID },
    },
  });
}
