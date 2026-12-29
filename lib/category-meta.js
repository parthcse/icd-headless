import { htmlToText } from "@/lib/faq-schema";

/**
 * Meta descriptions for /blog/category/<slug>/. A category not listed here uses its
 * WordPress description, or a short generic line.
 */
const DESCRIPTIONS = {
  "angularjs": "Read our AngularJS and Angular articles: what the framework does, how it compares with React, and what changed in Angular 18. Written for web teams.",
  "conversion-rate": "Learn how to turn more store visitors into buyers. Our conversion rate articles cover checkout, product pages, mobile, exit popups and full CRO checklists.",
  "digital-marketing": "Digital marketing articles on AI search, Google updates, online selling and industry strategy, with practical steps for store owners and manufacturers.",
  "ecommerce": "Practical eCommerce articles on choosing a platform, fixing checkout, growing sales, site maintenance and using AI in your store. Find your next guide.",
  "email-marketing": "Email marketing articles for online stores: how it works, common myths, choosing the right platform, and how it compares with paid ads. Start reading today.",
  "magento": "Magento articles on running costs, security patches, version upgrades, maintenance and how the platform compares with Shopify and WooCommerce.",
  "magento-2": "Step-by-step Magento 2 articles on upgrades, security, speed, Hyvä themes, SEO fixes and migrations, written for store owners and development teams.",
  "node-js": "Node.js articles from the Icecube Digital blog, including a detailed look at the new features and changes in the Node.js 22.9.0 release.",
  "ppc": "PPC articles on Google Ads campaign types, Performance Max, Local Service Ads, click fraud and AI bidding. Learn how to get more from your ad budget.",
  "seo": "SEO articles covering technical SEO, local search, eCommerce, Google core updates, analytics and AI search visibility. Browse practical guides and checklists.",
  "shopify": "Shopify articles on store speed, apps, SEO, Shopify Plus, migrations, new features and development costs. Find practical help for running your store.",
  "web-design": "Web design articles with trends, redesign signs, agency tips and guides for travel, furniture, automotive and restaurant websites. Get ideas for your site.",
  "web-development": "Web development articles on PHP, CMS choices, hosting, developer costs and the questions to ask before hiring an agency. Plan your next build with confidence.",
  "white-label-web-design-development": "White label web design and development articles for agencies: choosing a partner, comparing costs with an in-house team, and avoiding common mistakes.",
  "woocommerce": "WooCommerce articles on new releases, plugins, payment gateways, maintenance, AI tools and how it compares with Magento. Find help for your store.",
  "wordpress": "WordPress articles on security, page builders, hosting, maintenance costs, Core Web Vitals, AI tools and new releases. Read practical advice for your site.",
};

/** { label, title, description } for a category archive page; `category` is the CMS node. */
export function getCategoryMeta(category, slug, page = 1) {
  const label = htmlToText(category?.name) || slug;
  const description =
    DESCRIPTIONS[slug] || htmlToText(category?.description) || `${label} articles from the Icecube Digital blog.`;
  return page > 1
    ? { label, title: `${label} Articles, Page ${page} | Icecube Digital Blog`, description: `Page ${page}: ${description}` }
    : { label, title: `${label} Articles | Icecube Digital Blog`, description };
}
