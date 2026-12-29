# icd-headless

A headless **Next.js 16** front-end for **icecubedigital.com** (Icecube Digital, an eCommerce-focused web agency). Marketing/service pages are rendered from local, data-driven configuration; dynamic content (blog posts, portfolio items, case studies, testimonials) and per-page SEO are pulled from a **headless WordPress** backend over **WPGraphQL**.

**Live domain split** (the site is live): the public front-end is **`www.icecubedigital.com`** — this Next.js app, served by Node (`next start`) on **cPanel**, behind Cloudflare. The WordPress backend, media, and Yoast SEO now live on the **`cms.icecubedigital.com`** subdomain (GraphQL at `cms.icecubedigital.com/graphql`, uploads served from `cms…/wp-content/`).

The site is content-heavy — **~181 data-driven service/industry/location pages** plus a handful of bespoke landing pages, blog, and portfolio/case-study archives — so the architecture is built around a small set of reusable "section" components driven by plain data objects. **You add most pages by writing data, not JSX** (the exception is the fully-custom pages under `app/(special)/` — see [Special & bespoke pages](#special--bespoke-pages)).

---

## Table of contents

1. [Tech stack](#tech-stack)
2. [Getting started](#getting-started)
3. [Environment variables](#environment-variables)
4. [NPM scripts](#npm-scripts)
5. [Project structure](#project-structure)
6. [Routing](#routing)
7. [The page/section system](#the-pagesection-system) ← read this before building pages
8. [Adding a new service/industry page](#adding-a-new-serviceindustry-page)
9. [Special & bespoke pages](#special--bespoke-pages)
10. [Popup & CTA system](#popup--cta-system)
11. [SEO, sitemap & indexing](#seo-sitemap--indexing)
12. [Redirects (legacy URLs)](#redirects-legacy-urls)
13. [Dynamic year token](#dynamic-year-token)
14. [Styling (Tailwind, theme, icons)](#styling)
15. [Data layer (WPGraphQL, CPTs, testimonials)](#data-layer)
16. [Forms (contact + newsletter)](#forms)
17. [Fonts](#fonts)
18. [Carousels (no jQuery)](#carousels-no-jquery)
19. [Caching & performance](#caching--performance)
20. [Third-party scripts](#third-party-scripts)
21. [Deployment & operational notes](#deployment--operational-notes)
22. [Conventions & gotchas cheat-sheet](#conventions--gotchas-cheat-sheet)
23. [Reference docs](#reference-docs)

---

## Tech stack

| Area | Choice | Version |
|---|---|---|
| Framework | Next.js (App Router, RSC) | 16.1.7 |
| UI runtime | React | 19.2.3 |
| Styling | Tailwind CSS (**prebuilt**, not JIT at runtime) | 3.4.17 |
| CMS data | headless WordPress via `@apollo/client` + WPGraphQL | 4.1.6 |
| Animation | Framer Motion (hero) + Lenis (smooth scroll) | 12 / 1.3 |
| GraphQL | `graphql` | 16 |
| Fonts | Gilroy (self-hosted, `public/fonts/`) | — |
| Build tooling | Turbopack (dev/build), PostCSS + Autoprefixer, ESLint | — |

---

## Getting started

**Prerequisites:** Node.js 18.18+ (Next 16 requires a modern LTS) and npm.

```bash
# 1. install
npm install

# 2. create your local env (see the table below for the keys)
cp .env.local.example .env.local   # or create .env.local by hand

# 3. run the dev server (Turbopack)
npm run dev
# → http://localhost:3000
```

Load `http://localhost:3000/<slug>/` to view any registered page and diff it against the live site.

> **First-time note:** the compiled CSS at `public/css/output.css` is committed, so the app is styled out of the box. You only need `npm run build:css` after editing a **component's** class list (see [Styling](#styling)).

---

## Environment variables

Defined in `.env.local` (not committed). `NEXT_PUBLIC_*` are exposed to the browser; the rest are server-only.

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT` | public | WPGraphQL endpoint — now `https://cms.icecubedigital.com/graphql` (the WP backend moved to the `cms.` subdomain when the site went live). Source of blog posts, portfolio, case studies, Yoast SEO/schema, per-page ACF schema, and other CMS data. If unset, the Apollo client falls back to an invalid URI and CMS-backed sections degrade gracefully to empty. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | public | Cloudflare Turnstile site key for the contact form. Has a hard-coded production fallback; a test key is used automatically on non-production hosts. |
| `NEXT_PUBLIC_CF7_FORM_ID` | public | WordPress Contact Form 7 form id the contact form submits to (default `4751`). |
| `MAILCHIMP_API_KEY` | server | Mailchimp API key for the newsletter API route. |
| `MAILCHIMP_AUDIENCE_ID` | server | Mailchimp audience/list id for newsletter signups. |

---

## NPM scripts

| Script | What it does |
|---|---|
| `npm run dev` | Next dev server with Turbopack. |
| `npm run dev:webpack` | Dev server with Webpack (fallback if a Turbopack issue appears). |
| `npm run build` | Production build. **Statically renders every page**, so it's the definitive check that all ~380 routes compile and render. |
| `npm run build:css` | Builds the **single** site stylesheet: `styles/input.css` (which `@import`s `fonts.css` + `animated.css`) → `public/css/output.css`, minified. Run whenever you add/change a utility class **in a component**, or edit anything in `styles/`. |
| `npm run build:js` | Minifies (terser) `src/js/*.js` → `public/js/*.js`. |
| `npm run build:assets` | `build:css` + `build:js` — everything generated into `public/`. |
| `npm run start` | Serve the production build. |
| `npm run lint` | ESLint. |

### ⚠️ The asset build gotcha (important)

**Everything in `public/css/` and `public/js/` is GENERATED and minified — never hand-edit it.** Those files are linked directly by the root layout; **Next does NOT process them at request time** (no Tailwind JIT, no bundling).

| Edit this source | Then run | Generates |
|---|---|---|
| `styles/input.css` *(or any component class)* | `npm run build:css` | `public/css/output.css` |
| `styles/fonts.css` *(`@import`ed into input.css)* | `npm run build:css` | ⤷ inlined into `output.css` |
| `styles/animated.css` *(`@import`ed into input.css)* | `npm run build:css` | ⤷ inlined into `output.css` |
| `src/js/common-next.js` | `npm run build:js` | `public/js/common-next.js` |
| `src/js/load-design.js` | `npm run build:js` | `public/js/load-design.js` |

> **One stylesheet, on purpose.** `fonts.css` and `animated.css` used to be two extra `<link>`s in the root layout — three render-blocking round trips on every page. They're now `@import`ed at the top of `styles/input.css` and inlined by postcss-import at build time, so the browser fetches **one** blocking stylesheet. **Don't re-add them as `<link>` tags**, and keep the import order (fonts → animated → `@tailwind`) — it's the cascade order the old links had.

- **New utility class in a component** (`components/**`) → you MUST run `npm run build:css`, or the class won't be styled.
- **Data files never contain classes** — they're pure data, so editing `lib/services/**` needs no CSS rebuild.
- Content globs cover `app/`, `components/`, `lib/`.
- **Generated output is committed to git** — deploy is `git pull` + `npm run build`, which does *not* regenerate these. Rebuild locally and commit, or the live site serves the old asset.
- **There are no vendor JS files any more.** jQuery + Owl Carousel were removed 2026-07-20 — see [Carousels](#carousels-no-jquery).

---

## Project structure

```
icd-headless/
├── proxy.js                     # Proxies Yoast sitemaps + llms.txt CMS → www, serves /sitemap.xsl (Next 16 "proxy", was middleware)
├── app/                         # Next.js App Router
│   ├── layout.js                # Root layout: global CSS, fonts, SmoothScroll, SiteSchema, GetQuotePopup, scripts
│   ├── robots.js                # /robots.txt (points at the sitemap, declares canonical www host)
│   ├── page.js                  # Home page  /
│   ├── [slug]/page.js           # ★ Dynamic route for ALL data-driven service/industry/etc. pages
│   ├── (marketing)/             # Route group: about-us, contact-us, career, case-studies (index),
│   │                            #   our-portfolio (index), client-testimonials, privacy-policy, sitemap, thank-you, …
│   ├── (special)/               # ★ Fully-custom standalone landing pages (NOT the [slug] system):
│   │                            #   ai-whatsapp-quoting-system, icecube-ecommerce-ai-agent
│   ├── (resources)/             # learning, web-wednesday-newsletter
│   ├── (tools)/                 # meta-length-checker
│   ├── blog/                    # /blog + /blog/[slug] + /blog/category|author|page/…  (WP posts)
│   ├── portfolio/[slug]/        # individual portfolio items (WP CPT)
│   └── api/                     # route handlers: newsletter (Mailchimp), case-studies, portfolios
├── components/
│   ├── layout/                  # Header, Footer
│   ├── common/                  # ContactForm, SmoothScroll, RouteHandler, SiteSchema, PageSchema,
│   │                            #   GetQuotePopup, TrustedClientsSection, …
│   ├── services/                # ★ reusable "section" components consumed by the [slug] data files
│   ├── special/                 # ★ bespoke dark-theme components for the app/(special)/ pages
│   ├── home/ about/ blog/ portfolio/ case-studies/ testimonials/ contact/ …
│   └── icons/
├── lib/
│   ├── site-schema.js           # ★ Site-wide JSON-LD (one Organization + WebSite) — edit here
│   ├── services/                # ★ 175 page data files, grouped by category folder
│   │   ├── index.js             #   the registry: imports + MAP (slug → data) + getServiceData()
│   │   ├── common-section/      #   shared section presets (milestone, achievements, ourClients, ceoCta)
│   │   ├── ecommerce/ magento/ wordpress/ shopify/ woocommerce/ webflow/ white-label/
│   │   ├── digital-marketing/ ai/ development/ industry/ location/ packages/ resources/
│   ├── company/                 # "about the company" pages (why-work-with-us, mobile-application, …)
│   ├── testimonials.js          # static, slug-keyed testimonial store
│   ├── apollo-client.js         # Apollo/WPGraphQL client
│   ├── seo.js                   # Yoast metadata/schema by URI + per-page ACF schema + NOINDEX_PATHS
│   ├── wp-home-data.js          # CMS fetch helpers (case studies, portfolio, posts) with fallbacks
│   ├── blog.js portfolio.js case-studies.js wp-text.js
├── graphql/                     # GraphQL query documents (incl. seoQueries.js: Yoast meta/schema + ACF)
├── public/                      # ★ ALL css/ + js/ here is GENERATED & minified — never hand-edit
│   ├── css/                     #   output.css — the ONE site stylesheet (Tailwind+fonts+animations)
│   ├── fonts/                   # Gilroy family
│   ├── assets/{icons,photos,flags,gifs,testimonial,case-studies}/  # images, flags, GIFs, avatars
│   └── js/                      #   common-next.js + load-design.js (minified) — no vendor JS
├── styles/                      # CSS SOURCES → public/css/ (input.css, fonts.css, animated.css)
├── src/js/                      # JS SOURCES → public/js/ (common-next.js, load-design.js)
├── scripts/                     # one-off migration/extraction scripts (*.mjs)
└── SERVICE_PAGE_BUILD_GUIDE.md  # the page-building playbook (see Reference docs)
```

---

## Routing

| Route | Rendered by | Notes |
|---|---|---|
| `/` | `app/page.js` | Home |
| `/<slug>/` | `app/[slug]/page.js` | **Every service/industry/location/package/resource/company page.** Looked up via `getServiceData(slug)`. |
| `/about-us`, `/contact-us`, `/career`, … | `app/(marketing)/…` | Standalone static pages (route group, no URL prefix) |
| `/blog`, `/blog/<slug>`, `/blog/category/…` | `app/blog/…` | WordPress posts + archives |
| `/our-portfolio`, `/portfolio/<slug>` | `app/(marketing)` + `app/portfolio/[slug]` | Portfolio archive + item detail (WP CPT) |
| `/case-studies`, `/case-studies/<slug>` | `app/(marketing)` + dynamic | Case-study archive + detail (WP CPT) |
| `/ai-whatsapp-quoting-system`, `/icecube-ecommerce-ai-agent` | `app/(special)/…` | **Fully-custom** landing pages — own route + components, **not** the `[slug]` system |
| `/team/<slug>/` | `app/team/[slug]/page.js` | Team member profiles from the WP **`personnel`** CPT (ISR 10 min). Roster + content are 100 % CMS-driven. |
| `/sitemap.xml`, `/sitemap*.xml`, `/sitemap.xsl`, `/llms.txt` | `proxy.js` | Yoast sitemaps + stylesheet + llms.txt proxied from the CMS, rewritten to `www` |
| `/robots.txt` | `app/robots.js` | robots + `Sitemap:` line |
| `POST /api/newsletter` | `app/api/newsletter/route.js` | Mailchimp signup |

> Route groups `(marketing)`, `(special)`, `(resources)`, `(tools)` organize files **without** adding a URL segment.

---

## The page/section system

This is the heart of the codebase. **Read [`SERVICE_PAGE_BUILD_GUIDE.md`](./SERVICE_PAGE_BUILD_GUIDE.md) for the full playbook**; the essentials:

**1. One page = one data file** in `lib/services/<category>/<file>.js` that `export default`s a single `ServiceData` object:

```js
/** @type {import('../index').ServiceData} */
const AmazonPpc = {
  slug: "amazon-ppc-management-services",   // ← the URL (independent of the filename)
  pageTitle: "…",
  metaDescription: "…",
  banner: { … },
  milestone: milestoneSection,   // a shared common section
  caseStudy: { … },
  topIconBox: { … },
  faq: { … },
  // …
};
export default AmazonPpc;
```

**2. Render order = the order keys appear in the object.** No manual ordering needed (an optional `sectionOrder: [...]` can override).

**3. `app/[slug]/page.js` holds a `SECTION_RENDERERS` registry** mapping each key (`banner`, `topIconBox`, `faq`, …) to a component in `components/services/`. **A section renders only if its data key is present** — omit a key to skip it.

**4. Numbered variants** let you stack the same section type: `topIconBox`, `topIconBoxSecondary`, `topIconBoxTertiary`, …; likewise `infoBox*`, `plainText*`, `leftIconBox*`, `checkList*`, `cta*`, `imageText*`, `processSteps*`.

**5. Common (shared) sections** live in `lib/services/common-section/` and are imported, not hand-written, so they stay identical everywhere: `milestone`, `achievements`, `ourClients`, `ceoCta`. `getQuote: true` and `weServe: true` are **no-data** global sections (position them by placing the key).

**6. CPT-backed sections** take IDs/slugs, not content:
- `caseStudy` / `portfolio` → `postIds: [WP databaseIds]` (fetched live via WPGraphQL; cards degrade to image+title if ACF is empty).
- `testimonials` → `testimonialSlug` resolved against `lib/testimonials.js`.

**7. `renderParts`** — most text fields accept a plain string **or** a parts array for inline formatting:
```js
body: ["Plain text, a ", { bold: "bold run" }, ", and a ", { text: "link", href: "/relative/" }, "."]
```
Internal links are **relative**; external `http(s)://` links stay absolute and auto-open in a new tab.

**8. Filename vs slug convention** — the **filename is a short handle**; the `slug` field is the full SEO URL. E.g. `amazon-ppc.js` → slug `amazon-ppc-management-services`. The folder is organizational only; the flat `slug` is the URL.

---

## Adding a new service/industry page

```
1. Create lib/services/<category>/<short-name>.js   (copy a sibling as a template)
2. Fill in slug (the real URL), pageTitle, metaDescription, and the section keys in order.
3. Register it in lib/services/index.js — 2 edits:
     import MyPage from "./<category>/<short-name>";
     …and add to MAP:  "my-page-url-slug": MyPage,
4. npm run build   → confirms it prerenders (HTTP 200) with no crash.
```

That's the whole wiring — the route, metadata, and sections are automatic. For content parity rules, section shapes, the icon rule, and the auditor workflow, follow **`SERVICE_PAGE_BUILD_GUIDE.md`**.

---

## Special & bespoke pages

There are **two** distinct "special" tiers, and they are not the same thing:

**1. Fully-bespoke landing pages — NOT the `[slug]` system** (`app/(special)/` + `components/special/`).
`ai-whatsapp-quoting-system`, `icecube-ecommerce-ai-agent`. These have a layout that doesn't fit the shared service sections, so they're built like the about / newsletter pages: **their own route file** (`app/(special)/<slug>/page.js` with `generateMetadata` + `YoastSchema` + `Header`/`main`/`Footer` + `PageSchema`) composing **dedicated dark-theme components** from `components/special/` (`SpecialHero`, `FeatureCards`, `CompareTable`, `StepFlow`, `SplitCards`, `CostTable`, `FaqAccordion`, `CtaBand`, …). The hero's right column is a **GIF** (`public/assets/gifs/`).

> **Rule:** bespoke pages must **not** modify the service renderer (`app/[slug]/page.js`), `components/services/`, or `lib/services/index.js`. Add a new `app/(special)/<slug>/` route with components in `components/special/`.

**2. Bespoke *case studies* — a local route that overrides the `[slug]` template.**
**Optional sections on the ACF template.** Each renders only when its fields have data, in this order, just above "What Our Clients Say":

| Section | ACF fields (in `caseStudiesFields`) | Notes |
|---|---|---|
| **FAQs** | `cs_faqs_title` (text) + `case_study_faqs` repeater: `csf_question` (textarea), `csf_answer` (WYSIWYG) | Fixed label "FAQs"; H2 = the title field. Reuses `ServicesFaqSection` (the service-page accordion) in its `label` heading mode. Rows with no question are skipped. |
| **More Case Studies** | `related_case_studies_title` (text) + `related_case_studies` (relationship) | Fixed label; H2 = the title field. Reuses the `ServicesCaseStudySection` cards and its "More Case Studies" → `/case-studies/` button. ACF's return format for the relationship doesn't matter: WPGraphQL always returns a connection, and we read `databaseId`s. |

Most case studies come from the CMS via the ACF template (`app/(marketing)/case-studies/[slug]/page.js`). But some are long-form, table-heavy layouts whose content does **not** fit the `caseStudiesFields` ACF groups (challenge matrix, numbered solution blocks, before/after comparison, analytics screenshots). For those, add a **literal route segment** — `app/(marketing)/case-studies/<slug>/page.js` — which wins over the sibling `[slug]` segment automatically. First (and so far only) example: **`jewelry-direct`**. The recipe:
- Content is ported into the page file itself as plain data consts (verbatim from the CMS page), rendered with local table/section helpers. No CMS fetch for the body.
- Screenshots are downloaded into `public/assets/case-studies/<slug>/` (self-contained, covered by the `/assets` 30-day cache header).
- Add the slug to **`BESPOKE_CASE_STUDY_SLUGS`** in `lib/case-studies.js` so `getAllCaseStudySlugs()` excludes it — otherwise the dynamic `[slug]` route also prerenders a broken, ACF-empty copy.
- **Hybrid CMS:** keep the WP case-study post published. The `/case-studies` **listing card** and the page's **Yoast metadata** (`getYoastMetadataByUri`) still come from it; only the detail body is local. Unpublish the WP post and the card + metadata disappear.

---

## Popup & CTA system

- A single **`<GetQuotePopup/>`** lives in the root layout and **auto-opens** after a delay.
- Any CTA with **`ctaHref: "popup"`** (via `ServiceCtaButton`) dispatches the `icd:open-quote-popup` event to open it — no per-button wiring. `QuotePopupButton` (used e.g. on `/meta-length-checker/`) fires the same event.
- **Two-button CTA band:** add `ctaLabelSecondary` + `ctaHrefSecondary` to a `cta` section to render a second (outline) button stacked under the primary.

> **Removed 2026-07-20:** the per-page **popup variant** (`popup: {…}` + `PopupVariantRegistrar` + `popupVariantStore`) and the **`guaranteeBadge`** banner flag. They existed only for the retired `seo-company-*` / `digital-marketing-agency-ahmedabad` pages; `GetQuotePopup` now always shows the single default. Re-add from git history if a page needs a custom popup again.

---

## SEO, sitemap & indexing

- **Per-page Yoast SEO:** `generateMetadata` → `getYoastMetadataByUri(uri)` (`lib/seo.js`) pulls title / description / OG / Twitter from the CMS. **Canonical** is always emitted: Yoast's GraphQL canonical comes back empty, so every page falls back to a **self-referencing `www` canonical** (`https://www.icecubedigital.com/<path>/`, via `PUBLIC_ORIGIN`).
- **Indexability is decoupled from the CMS** *(important — read this):* the frontend is **indexable by DEFAULT** and does **not** inherit Yoast's `noindex`. Only paths listed in **`NOINDEX_PATHS`** (`lib/seo.js`, currently `/thank-you/`) emit `noindex, follow`. This is deliberate: WordPress "Discourage search engines" can stay **ON** to hide the `cms.` backend without ever noindexing the live front-end. Add a path to `NOINDEX_PATHS` to noindex a page.
- **Site-wide JSON-LD:** `lib/site-schema.js` (one Organization + WebSite) is rendered on every page by `<SiteSchema/>` in the root layout. **Edit the schema there.**
- **Per-page JSON-LD:** the WordPress ACF field `seo_schema_data` (GraphQL `pageFields.seoSchemaData`) is fetched by `getPageSchemaByUri` and rendered right before the footer by **`<PageSchema uri/>`** (on `[slug]`, home, and standalone routes). Renders nothing when the field is empty; wraps bare JSON in a `<script type="application/ld+json">` if the editor omitted the tag.
- **Sitemap:** `proxy.js` (the Next 16 "proxy" file convention — formerly `middleware.js`) proxies Yoast's `/sitemap*.xml` from the CMS and rewrites `cms.` → `www.` (keeping `/wp-content/` media on the CMS). It also proxies Yoast's XSL stylesheet at same-origin **`/sitemap.xsl`** (and repoints the sitemap at it) so the styled sitemap view renders — browsers block cross-origin XSLT, which otherwise blanks/hangs the view. Two behaviours to know:
  - **`/sitemap.xml` 301-redirects to `/sitemap_index.xml`** (matching Yoast's default) so there's a single canonical sitemap URL instead of the same index served at two URLs. Submit `/sitemap_index.xml` to Search Console.
  - **`EXCLUDED_SITEMAPS`** (top of `proxy.js`) drops sub-sitemaps from the index *and* 404s them directly — currently `cs_category-sitemap.xml`. Add a basename to that array to hide another.
- **robots.txt:** `app/robots.js` (allow all, disallow `/api/`, `Sitemap:` + canonical `Host:` = www).
- **llms.txt:** `proxy.js` also serves `/llms.txt` — Yoast's LLM-facing site overview — proxied from the CMS (it already emits `www.` URLs). Like the sitemap, it 404s until redeployed.
- **⚠️ Build-time:** metadata, JSON-LD, and sitemap are generated at **build time** — after any CMS SEO change you must **redeploy**, then request reindexing in Google Search Console.

### JSON-LD structure — don't "tidy" this (it's deliberate)

`lib/site-schema.js` emits **one `<script>`**: an `@graph` with a single **Organization** (`@id` …/#organization, the one company entity) and the `WebSite` that names it as publisher. There is **no LocalBusiness**, and deliberately **no `aggregateRating`/`Review`, `priceRange`, `geo`, `openingHoursSpecification`, `department` or telephone** — a self-assigned rating is self-serving (not eligible for stars) and phone numbers are removed sitewide. Do not re-add them, nor split the company into a second entity.

Related rules enforced in code:

- **`cleanYoastSchema()`** (`lib/seo.js`) repairs Yoast's breadcrumbs: Yoast omits `item` from the last crumb, so we fill `item` on **every** crumb with the page's own URL. The home page's one-item breadcrumb is dropped (Google requires two). It also drops Yoast's duplicate `WebSite` node and strips `SearchAction` (the site has no search).
- **`PageSchema`** strips any `aggregateRating` out of the per-page CMS schema (`seoSchemaData`), so a rating pasted into WordPress never reaches the page.
- **FAQPage schema:** automatic. Any service page or blog post with a FAQ section gets it, built from the FAQs the page shows (`lib/faq-schema.js`). FAQPage code stored in WordPress is ignored, so nothing needs adding there. Exception: posts whose FAQs are typed into the body instead of the post FAQ fields still need the pasted code.
- **BlogPosting schema:** automatic for every blog post, built from its H1, byline, dates, featured image and Yoast description (`lib/article-schema.js`). It replaces Yoast's own `Article` node (same `@id`) and any BlogPosting code pasted into the post content. Add new authors to `TEAM_SLUG` there; a post by "Admin" or with no author is credited to Icecube Digital.
- **WebPage + BreadcrumbList:** come from Yoast. `PAGE_TYPES` in `lib/seo.js` turns the about, contact, blog and portfolio pages into AboutPage / ContactPage / CollectionPage. Pages WordPress does not know (the blinds pages) and blog category / author pages get them from `lib/page-graph.js` instead. Paginated archives (`/page/N/`) carry only the site-wide schema on purpose.
- **Team profile schema:** `/team/<slug>/` gets ProfilePage + Person + BreadcrumbList from the CMS profile (`lib/team-schema.js`). The Person `@id` is shared with the Organization founders and blog authors.
- **Look-alike letters:** Cyrillic letters pasted into WordPress copy are turned into Latin ones for every GraphQL result (`lib/latin.js`, used in `lib/apollo-client.js`). URLs are left alone.
- **VideoObject schema:** stays in WordPress, but `lib/video-schema.js` corrects the YouTube thumbnail, embed URL and publisher on output, and the length of the three testimonial videos.
- **Service schema (service / packages / city pages):** `PageSchema` always drops CMS `Product` nodes and, for URLs listed in `lib/service-schema-data.js` (from the schema audit matrix), replaces old Service blocks with one generated Service (`lib/service-schema.js`; provider = the one Organization). SEO-authored Service nodes that already have an `@id` and `serviceType` (the USA city pages) are kept. `areaServed` and `offers` come from the data file; offers must match prices visible on the page (the two Australia packages pages have none until their currency is confirmed). To add a page, add a line to the data file.

---

## Redirects (legacy URLs)

**Edit one file: [`lib/redirects.mjs`](./lib/redirects.mjs).** `next.config.mjs` reads it automatically — nothing else to touch.

```js
export const REDIRECTS = [
  ["/old/path/", "/new/path/"],
];
```

- All entries are served as **301 Moved Permanently** (explicit `statusCode: 301`, *not* Next's default `permanent: true` which emits 308 — 301 is what SEO tooling expects).
- **Destinations are stored as paths.** A full `https://www.icecubedigital.com/...` URL also works — `next.config.mjs` converts it at build time. Paths matter because a hardcoded `www` destination would bounce **preview** traffic to production.
- **Cross-domain destinations are absolute URLs and pass through untouched.** `toDestination()` only shortens same-domain `www.icecubedigital.com` URLs to paths; anything else (e.g. `https://www.icecubedigital.in/...`) is emitted as-is. The block at the top of `redirects.mjs` sends the pages retired from this project (`smm-packages-india`, `ppc-packages-in-india`, `seo-packages-in-india`, `seo-company-ahmedabad`, `seo-company-gujarat`, `digital-marketing-agency-ahmedabad`, `career`) to the **.in** site.
- **Order matters** — Next matches top-down. Exact paths are listed first, the handful of wildcard rules last, so a specific match always wins.
- **Wildcards use Next syntax**, not the `*` from an Apache/WordPress export:

  | Sheet / Apache | Next.js |
  |---|---|
  | `/in/*` | `/in/:path*` |
  | `/tag/*` | `/tag/:path*` |
  | `/blog/author/x/page/*/` | `/blog/author/x/page/:page*` |

  A bare `*` is rejected at boot with `invalid-route-source` — **check the dev-server log after a bulk import.**

**When importing a batch (the list came from a Google Sheet), validate first:**

1. **Sources must start with `/`** and keep the trailing slash (`trailingSlash: true`).
2. **No self-redirects** (`source === destination`) — infinite loop.
3. **Flatten chains.** If `A→B` and `B→C`, rewrite as `A→C`; two hops wastes link equity and slows the visitor.
4. **No collision with a live route.** A redirect source that matches a real page **shadows** it (redirects run before routing). Cross-check against the `MAP` keys in `lib/services/index.js` and the `app/` routes.

> ~900 entries compile fine in `next.config.mjs`. If the list ever grows well past ~1,000 and build/route-matching slows, move it to a `Map` lookup in `proxy.js` (O(1)); the data file can stay as-is.

---

## Dynamic year token

Marketing copy that should always read "the current year" uses a **`{{year}}` token** instead of a hardcoded year:

```js
pageTitle: "How Much Does SEO Cost in {{year}}?",
```

- Resolved centrally in **`getServiceData()`** via `resolveYearTokens()` (`lib/current-year.js`), so it works in **any** service-data string — title, heading, body, FAQ, CTA. Both `{{year}}` and `{{ year }}` are accepted.
- Evaluated at build/render time, so it refreshes on every deploy.
- Use `currentYear()` directly in a component (`{currentYear()}`) — the token is for *data*, not JSX.

**⚠️ Never token-ise a statistic, a historical fact, or a dated projection.** `"5.24 billion users as of January 2025"` must stay 2025 — swapping it to the current year misattributes the source. Only replace a year that plainly means *now*.

> **The page `<title>`/meta is NOT covered by this.** Titles come from **Yoast** (the CMS), which overrides the data file's `pageTitle`. To make a title's year dynamic you must put `{{year}}` in the Yoast SEO title in WordPress.

---

## Styling

- **Tailwind is prebuilt** into `public/css/output.css` (see the [CSS gotcha](#️-the-css-build-gotcha-important)). Source: `styles/input.css`.
- **Theme:** primary orange `#F17E3F`; Gilroy font; custom fluid spacing utilities (`.py-space`, `.py-space-small`, …); custom breakpoints.
- **Arbitrary values** use underscores for spaces: `w-[calc(50%_-_12px)]`.
- **Alignment prop is `contentAlign`** (`"left"` / `"center"`) on `topIconBox` / `infoBox` / `information` sections. (Older code used `textAlign`; it has been standardized to `contentAlign`.)
- **Icon convention (strict):** icons used in `topIconBox` / `leftIconBox` grids must be **circular-badge SVGs** — a 108×108 SVG with `<rect … rx="54" fill="white"/>` behind a black glyph. Verify with `grep -l 'rx="54"' public/assets/icons/<name>.svg`. Flat brand/payment logos (`facebook.svg`, `stripe-icon.svg`, …) are for the footer/inline strips only; never in an icon-box grid. If a badge grid needs a brand mark, create a `-circle` variant.

---

## Data layer

- **`lib/apollo-client.js`** creates the Apollo client from `NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT` (read-only, server-side SSR).
- **`lib/wp-home-data.js`** + **`graphql/`** hold the fetch helpers and query documents for the WordPress CPTs: `posts`, `allPortfolio`/`portfolios`, and `caseStudies` (with their ACF fields). **All fetches fail gracefully** — an empty/failed response degrades a section to a clean fallback rather than crashing the page.
- **Team members** (`lib/team.js` + `graphql/teamQueries.js`): the WordPress **`personnel`** CPT (GraphQL `personnel` / `allPersonnel`, ACF group `teamFields`). Everything — name, designation, photo, quote, skills, bio — comes from the CMS; there are **no local fallbacks or images**. Roster order is **publish-date DESC**, so reordering the team is a CMS date edit, not a code change. `memberShortName` (optional) gives the about-page cards a compact label and falls back to `memberName`. Powers both the about-page grid and `/team/<slug>/`.
- **Testimonials are static**, not fetched: `lib/testimonials.js` exports a slug-keyed array (`{ slug, name, designation, quote, avatar, avatarAlt }`). `quote` may be a string or an array of paragraphs (each a string or a parts array for inline links). Add a new entry here and point a page's `testimonialSlug` at it. Avatars live in `public/assets/testimonial/`.

---

## Forms

- **Contact form** (`components/common/ContactForm.js`): submits **directly to the live WordPress Contact Form 7** form (id from `NEXT_PUBLIC_CF7_FORM_ID`, default `4751`) at `/wp-json/contact-form-7/v1/contact-forms/<id>/feedback`. Bot protection is **Cloudflare Turnstile** (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, with a test key on non-production hosts). It also does light geo-IP country prefill.
  - **CF7 rejects a submission without a valid Turnstile token**, so if the widget fails the visitor is blocked. The widget therefore runs `retry: "auto"` and only surfaces the "Security check couldn't load (Turnstile …)" message after **3 consecutive failures** — a transient blip self-heals silently. A success callback clears the stale message and resets the counter.
  - **Turnstile `600010`** = the challenge couldn't execute client-side. Usually transient (network, device clock skew, privacy extensions). If it's *consistent*, check the widget's **hostname allow-list** in the Cloudflare dashboard — every host the site serves on (`www.`, apex, and any staging host) must be listed.
- **Newsletter** (`app/api/newsletter/route.js`): server-side Mailchimp signup using `MAILCHIMP_API_KEY` + `MAILCHIMP_AUDIENCE_ID`.

---

## Fonts

**Gilroy** is self-hosted from `public/fonts/` and wired via CSS (not `next/font`). Preloaded in the root layout to avoid layout shift (CLS). Only **woff2 + woff** are shipped — see [Caching & performance](#caching--performance).

---

## Carousels (no jQuery)

All sliders use **[`components/common/Carousel.js`](./components/common/Carousel.js)** — a small dependency-free React component. **There is no jQuery and no Owl Carousel in this project** (removed 2026-07-20): Owl is a jQuery plugin, so between them they forced ~42 KiB of vendor JS onto all ~386 pages when only **2** pages actually contain a carousel. `common-next.js` never used jQuery for anything else.

It deliberately renders the **same DOM and class names Owl did** — `.owl-carousel` / `.owl-stage-outer` / `.owl-stage` / `.owl-item` / `.owl-nav` / `.owl-prev` / `.owl-next` — so the existing per-section nav styling in `styles/input.css` (`.home-customer .owl-nav`, `.about-our-culture-slider .owl-nav`, `.owl-carousel .owl-nav button`, …) keeps applying untouched. **Keep those class names** if you refactor it. The core layout rules that `owl.carousel.min.css` used to provide now live in `styles/input.css`.

| Prop | Purpose |
|---|---|
| `autoWidth` | Slides keep their natural width (used by the testimonial + success-story sliders, whose cards size themselves via `max-w-*` / `me-*`). |
| `responsive` | `{minWidth: itemsVisible}` for fixed N-up — e.g. `{0:2, 768:3, 1024:5}` on the culture slider. |
| `gap` | Pixel gap between slides (N-up mode). |
| `autoplay` | Milliseconds between slides; `0`/omitted = off. Pauses on hover. |
| `nav` | Show prev/next arrows (default `true`). |
| `loop` | Seamless loop (default `true`). Set `false` when every item must stay tappable — loop clones are `inert` The track then stops at either end. |
| `mobileOnly` | Slider **below 768px only**; from `md` up the stage becomes a CSS grid laid out by `stageClassName` (e.g. `"md:grid-cols-2 lg:grid-cols-3 md:gap-space-small"`), with swipe/autoplay/nav/clones off. Done in CSS (`.carousel-mobile-only` in `styles/input.css`), so there is no layout jump on hydration. Used by the service-page Portfolio + Case Study sections (1 slide at a time; add `slider-nav-on-image` to put the arrows on the card image — see the comment in `styles/input.css`). |
| `stageClassName` | Extra classes on `.owl-stage` — the desktop grid for `mobileOnly`. |
| `navAnchor` | Selector of an element inside each slide (e.g. `"figure"`) to pin the arrows to. The carousel measures it and sets `--nav-y` / `--nav-start` / `--nav-end` on `.owl-nav`; pair with the `slider-nav-on-image` class. Used by the Portfolio + Case Study sliders. |

**Home Creative Services tabs** are React state in [`components/home/ServicesTabs.js`](./components/home/ServicesTabs.js) (content stays in `ServicesSection.js`). They do **not** use `Carousel`: below 768px the strip is a native `overflow-x` scroller (scrollbar hidden via `.no-scrollbar`), because native scrolling follows the finger with the phone's own momentum, while the carousel jumps one slot per swipe. The `animate` reveal classes sit on wrappers React never re-renders — `common-next.js` adds `start` straight to the DOM, and React rewriting that element's `className` on a tab change would drop it and hide the tab.

**Looping is seamless:** the track renders the slides twice and snaps back with the transition disabled once it crosses into the clone set, so autoplay never visibly rewinds. Going **back** from the first slide is two moves: a silent jump to its copy in the clone set, then an animated step back on the next frame (`stepBackRef` in `prev()`). If only the jump happens, the slider looks stuck on slide 1 — that was a real bug, fixed 2026-09-18. That's why the built HTML shows 2× the slide count in `.owl-item` — expected, not a bug.

The three usages: `HappyCustomersSection` and `SuccessStoriesSection` (both `autoWidth`), and `AboutOurCultureSection` (`responsive` + `gap={20}` + `autoplay={3000}`).

> Unrelated: `components/case-studies/TestimonialSlider.js` is a separate, older one-at-a-time React slider with its own dots UI. It was already jQuery-free and is left as-is.

---

## Caching & performance

### Static-asset `Cache-Control` (`next.config.mjs` → `headers()`)

Next serves everything in `public/` with `Cache-Control: public, max-age=0` by default. That tells the browser **and** Cloudflare not to cache, so every font, stylesheet and image made a full round trip to the origin — measured at **~1.0 s** from a Singapore Cloudflare edge, for **577 KiB per visitor**.

`headers()` overrides that per directory. The TTLs deliberately differ, because these filenames are **not** content-hashed (unlike `/_next/static/*`, which Next already marks immutable):

| Path | TTL | Why |
| --- | --- | --- |
| `/fonts/:path*` | 1 year, `immutable` | woff2 files are never edited in place |
| `/assets/:path*` | 30 days | images — purge Cloudflare if you replace one keeping its filename |
| `/js/:path*` | 1 day + SWR 1 week | vendor libs are pinned; `common-next.js` / `load-design.js` do get edited |
| `/css/:path*` | 1 hour + SWR 1 day | `output.css` is regenerated by `npm run build:css` and keeps its name |

**Don't raise the CSS/JS TTLs** without content-hashing the filenames first — a long `immutable` on a file that gets overwritten in place strands visitors on a stale copy.

Cloudflare already caches these file types by default; it only needed the origin's permission. Verify after deploying:

```bash
curl -sSI https://www.icecubedigital.com/css/output.css | grep -i 'cache-control\|cf-cache-status'
# want: cf-cache-status: HIT   (first request per edge PoP will legitimately be MISS)
```

### HTML is still not edge-cached

`cf-cache-status: DYNAMIC` on HTML is expected — **Cloudflare never caches HTML without an explicit Cache Rule.** Measured TTFB is ~1.27 s and it is the single largest component of LCP (field LCP 2.9 s; INP and CLS both pass comfortably).

> ⚠️ If you add that Cache Rule, **set an Edge Cache TTL override of ~5–15 min.** Next sends `cache-control: s-maxage=31536000` for fully-static pages. If Cloudflare honours it, your pages freeze for a **year** and ISR (`x-nextjs-stale-time: 300`) stops meaning anything.

### Render-blocking CSS + fonts (done 2026-07-20)

- **Three blocking stylesheets → one.** `fonts.css` + `animated.css` are `@import`ed into `styles/input.css` and inlined into `output.css` at build time. Only `output.css` is `<link>`ed. Verify: the `<head>` should contain exactly **one** `rel="stylesheet"`.
- **Legacy font formats dropped.** `@font-face` now serves **woff2 + woff only** (~99.9% browser coverage, and `"not dead"` in browserslist already excludes IE11). The `.eot`/`.ttf` references *and* their 40 files (**5.9 MB**) were removed. Note: this shrinks the render-blocking CSS and the repo — it does **not** change download size for real users, who only ever fetched woff2.
- **Assets are minified** — see [The asset build gotcha](#-the-asset-build-gotcha-important). Savings are modest over gzip; the parse-time and request-count reductions are the real wins.

### Known non-issues (don't burn time here)

- **Network dependency tree** — critical path ~353 ms; Lighthouse explicitly reports no preconnect candidates.
- **`email-decode.min.js`** — Cloudflare Email Address Obfuscation (Scrape Shield), not project code.
- **Legacy JavaScript (~24 KiB)** — 13.5 KiB from browserslist `"> 0.5%"`, 10.5 KiB from Lucky Orange's own bundle. Tightening browserslist drops iOS 15.0–15.3 support to save 13.5 KiB; not a good trade.

---

## Third-party scripts

All live in `components/common/Analytics.js`, rendered from the root layout.

| Script | Strategy | Notes |
| --- | --- | --- |
| Google Tag Manager | `afterInteractive` | Needs to fire early for tracking accuracy |
| Lucky Orange | `lazyOnload` | Legacy pre-2021 snippet, site `73641` |
| Hello Bar | `afterInteractive` | Left early **on purpose** — it injects a bar at the top of the page, so deferring it risks a CLS regression |
| JivoChat | `lazyOnload` | ~18 KiB loader that pulls a much larger chat bundle |
| Hotjar | **disabled** | Commented out — delete the two markers to restore |
| Cloudflare Turnstile | **on form interaction** | See below — deliberately *not* loaded on page view |

**Turnstile loads only when a visitor engages the contact form** (`pointerenter` / `touchstart` / `focus` on the `<form>`, wired in `ContactForm.js`). It is *not* rendered on mount. Two reasons: it costs main-thread time on every page, and its bot-fingerprinting probes WebGL, emitting ~100 `WebGL: INVALID_ENUM` console warnings **per page** — which pile up endlessly under client-side navigation. Viewport-based arming was tried first and was not enough: service pages put the form in the hero banner, so it was always on-screen at load. Hover/tap gives the widget seconds of lead time and the visitor still has a whole form to fill, so a token is ready well before submit; if it somehow isn't, submit already shows "Please complete the security check".

**Not in this repo** (don't go looking for them): **Microsoft Clarity** and Google's `wcm/loader.js` are injected by the **GTM container**; the Cloudflare Insights beacon is auto-injected by Cloudflare. Clarity does the same job as Hotjar, which is why disabling Hotjar didn't leave the site without session recording.

Gotchas:

- **Don't re-add the Lucky Orange tag with site-id `461ec88d`.** `settings.luckyorange.com/461ec88d` returns **404** — it loaded 42 KiB, recorded nothing, and logged a console error on every page view.
- **Lucky Orange's legacy `clickstream.js` opens websockets to `visitors.live`** that fail inside Google's PageSpeed runner. Those hosts resolve fine on a real network, so **real visitors are unaffected** — but it fails the Best Practices "errors in console" audit, and that audit is binary (7 errors fail it exactly as hard as 1).
- **Best Practices 100 is not reachable with this stack.** Third-party cookies (weight 5) fails by definition with any of these scripts, and the Shared Storage API deprecation fires inside Google's own tag. ~90 is the realistic ceiling.

---

## Deployment & operational notes

Deploys to **cPanel** (Node running `next start`) — *not* Vercel. Deploy is `git pull` + `npm run build` on the server. The front-end is **`www.icecubedigital.com`**; the WordPress backend + media + Yoast SEO live on **`cms.icecubedigital.com`**. Both sit behind Cloudflare. Real gotchas:

- **Build-time SEO & content:** metadata, JSON-LD, and the sitemap are generated at **build time** — after any CMS content or SEO change, **rebuild**, or the live site won't reflect it. (This is why the whole live site once showed `noindex`; see [SEO, sitemap & indexing](#seo-sitemap--indexing).)
- **Empty CMS data at build time (403):** Cloudflare **Bot Fight Mode** can challenge the **build server's IP**, so WPGraphQL returns 403 and CMS-backed sections render empty. **Fix:** disable Bot Fight Mode for the GraphQL path, then rebuild.
- **Contact-form "spam" rejections on a new domain:** add the new host to the **Turnstile allowlist** in Cloudflare, or CF7 rejects submissions as spam.
- **Stale/cross-page clones from Cloudflare cache:** when scraping/verifying live pages you may receive a *different page's* cached body. Re-fetch (cache-bust) until the body matches the expected topic, and **purge the Cloudflare cache** for a URL before treating live as source-of-truth.

---

## Conventions & gotchas cheat-sheet

- **Data files:** tabs for indentation; one `/** @type {import('…/index').ServiceData} */` JSDoc line; a `BTN_ARROW` SVG-path const at the top; multi-line objects for long bodies; **no CSS classes** and **no other comments**.
- **Links** in content are **relative** (`/slug/`); third-party links stay absolute.
- **Normalize homoglyphs / fix live typos** — output clean ASCII English; don't mirror source typos.
- **`topIconBox` singular `subtitle` renders raw** — if it contains an inline link or multiple paragraphs, use the plural **`subtitles`** instead (a `{text,href}` in a raw field crashes the build).
- **Always run `npm run build`** after adding/editing pages — a syntax check does not catch render crashes; the full static render does.
- **New component class → `npm run build:css`.**
- **Titles come from Yoast, not the data file.** `generateMetadata` spreads the Yoast result *over* `data.pageTitle`/`metaDescription`, so those are only fallbacks. Editing `pageTitle` won't change the live `<title>` — change it in WordPress.
- **`{{year}}` for "current year" copy** — never hardcode it, and never token-ise a statistic or dated fact. See [Dynamic year token](#dynamic-year-token).
- **Redirects live in `lib/redirects.mjs`** (301s). A bare `*` in a source is invalid — use `:path*`. See [Redirects](#redirects-legacy-urls).
- **Keep ONE company entity in the site schema** (Organization, `@id` …/#organization) — no LocalBusiness, no rating. See [JSON-LD structure](#json-ld-structure--dont-tidy-this-its-deliberate).
- **Editing `next.config.mjs` (or `lib/redirects.mjs`) requires a dev-server restart** — config is read once at boot, so changes are invisible until you restart.
- **Turbopack sometimes misses `sed -i` edits.** If a data-file change doesn't show up, it's a stale dev cache, not your code — restart the dev server. Watch for `Port 3000 is in use … using 3001` / `Unable to acquire lock`: a zombie `next dev` is still holding the port and you'll be testing the *old* build. Kill it by PID.
- **Below-the-fold `<img>` needs `loading="lazy"`** — React 19 auto-emits a `<link rel="preload">` for every server-rendered image, which triggers Chrome's "preloaded but not used" warning and wastes bandwidth. This compounds badly with client-side navigation: the console never clears, so every page you visit stacks more warnings.
  - **Keep eager:** anything above the fold — the hero/banner background (`fetchPriority="high"`, it's the LCP element), the header logo, the floating WhatsApp button.
  - **Owl carousels are fine to lazy _if_ CSS reserves the box** (an explicit width or `aspect-[…]`), because the slider then measures correctly whether or not the image has loaded. Only images relying on their *intrinsic* size must stay eager — e.g. `AboutOurCultureSection`, whose `<img>` has no width/aspect, so lazy would give Owl a 0-height stage on init.
- **Nav links (Header/Footer) use `<Link prefetch={false}>`** — internal navigation is `next/link` (client-side, no reload), but the header mega-menu has ~180 links. With default prefetch, Next eagerly prefetches every one on page load, and React 19 injects a `<link rel="preload" as="image">` for each target page's banner image into the *current* head → a flood of "preloaded but not used" warnings on every page. `prefetch={false}` stops the eager prefetch while keeping soft navigation (Next fetches on click instead). **Any new nav/menu link must set `prefetch={false}`.** Content links (home cards, in-body CTAs) keep default prefetch — they're few and curated.
- **Never lengthen the `/css/` or `/js/` cache TTL** in `next.config.mjs` — those filenames aren't content-hashed, so a long `immutable` strands visitors on a stale build. See [Caching & performance](#caching--performance).
- **A PageSpeed console error isn't automatically a real one.** Lighthouse's runner fails websocket connections that work fine for real visitors — resolve the host yourself before "fixing" it. The audit still costs you the point either way.
- **Adding a third-party script? Default to `lazyOnload`.** Only GTM needs `afterInteractive`. Exception: anything that injects visible UI near the top of the page (e.g. Hello Bar), where deferring trades a JS win for a CLS loss.
- **Live is cPanel, not Vercel** — deploy is `git pull` + `npm run build` on the server. There is no dashboard redeploy button.

---

## Reference docs

- **[`SERVICE_PAGE_BUILD_GUIDE.md`](./SERVICE_PAGE_BUILD_GUIDE.md)** — the authoritative, in-depth playbook for building/auditing service & industry pages (section shapes, content-parity "golden rules", the live-fetch/auditor workflow, the icon rule, and the catalogue of past mistakes).

  > This is a **working document for the current page build-out**. It is intended to be removed once the page set is complete — keep it until the team decides the build phase is done.
