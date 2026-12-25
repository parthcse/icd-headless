/**
 * Bespoke case study — Shooting Stuff (Magento migration SEO recovery).
 *
 * Same type as the Mahesh Eng. Works case study: a standalone route whose
 * content lives HERE in code, not in the CMS. A literal route segment wins over
 * the sibling dynamic [slug] segment, so this file serves the URL on its own.
 *
 * NOTHING comes from WordPress: the title, meta description and JSON-LD
 * (Article + FAQPage) are all defined in this file. There is no CMS stub post,
 * so the /case-studies listing grid (which reads the CMS) does not show a card
 * for it. To add one, create a case-study post with this slug in WordPress and
 * add the slug to BESPOKE_CASE_STUDY_SLUGS in lib/case-studies.js.
 *
 * COPY: ported from "Shooting Stuff - SEO Case Study for Icecube Digital
 * Website.docx". Data is current to 24 December 2026; refresh the "Almost a
 * year later" section and the after-handover tables if this is edited much later.
 *
 * IMAGES: /public/assets/case-studies/shooting-stuff/ (the eight fig-* files).
 */
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GetQuoteSection from "@/components/home/GetQuoteSection";
import WeServeSection from "@/components/home/WeServeSection";
import CaseStudyBanner from "@/components/case-studies/CaseStudyBanner";
import CaseStudyTestimonials from "@/components/case-studies/CaseStudyTestimonials";
import FaqAccordion from "@/components/common/FaqAccordion";
import { canonicalUrl } from "@/lib/seo";
import { linkAttrs } from "@/lib/link-attrs";

const SITE = "https://www.icecubedigital.com";
const URI = "/case-studies/shooting-stuff-magento-migration-seo-recovery/";
const IMG = "/assets/case-studies/shooting-stuff";
const PUBLISHED = "2026-12-25";
const CLIENT = "Shooting Stuff";

const META_TITLE = "Shooting Stuff SEO Case Study: Magento Migration Recovery";
const META_DESCRIPTION =
  "How we found why Shooting Stuff lost 70% of its rankings after a Magento upgrade, fixed it in the right order, and grew to 1,000+ ranking keywords.";

const BTN_ARROW =
  "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 13 13" fill="currentColor" aria-hidden="true">
    <path d={BTN_ARROW} />
  </svg>
);

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

const INTRO = {
	"kicker": "MAGENTO MIGRATION RECOVERY | TECHNICAL SEO",
	"title": "How We Recovered Shooting Stuff’s Google Traffic After a Magento Migration Wiped Out 70% of Its Rankings",
	"byline": "Project led by Nitin Devle, Digital Marketing Manager, Icecube Digital",
	"lead": [
		"Shooting Stuff sells firearms, ammunition, reloading equipment and shooting accessories online and from its store in Centurion, South Africa. In January 2025 a planned Magento upgrade cut the site’s Google traffic by more than half, and seven weeks of the usual fixes hadn’t brought it back.",
		"This case study covers what actually caused the drop, what we fixed and in what order, how we worked with Shooting Stuff’s own team, and what the numbers looked like almost a year after our work ended. Every figure comes from Shooting Stuff’s Google Search Console and Google Analytics, or from Semrush, and is dated."
	],
	"stats": [
		{
			"value": "≈1,020",
			"label": "ranking keywords in December 2026, up from ≈190 at the low point (an all-time high)"
		},
		{
			"value": "742 / day",
			"label": "average Google clicks in the 11 months after our engagement ended (200–300 a day at the low point)"
		},
		{
			"value": "849 / day",
			"label": "peak monthly average, reached in March 2026"
		},
		{
			"value": "21 → 30",
			"label": "priority keywords in Google’s top 10; top-3 positions rose from 3 to 17"
		}
	],
	"facts": [
		[
			"Client",
			"Shooting Stuff (shootingstuff.co.za)"
		],
		[
			"Industry",
			"Firearms, ammunition, reloading equipment and shooting accessories: online store plus a retail shop in Centurion, South Africa"
		],
		[
			"Platform",
			"Magento 2.4.7, about 4,700 products and 5,000 indexable pages, with most shoppers on mobile"
		],
		[
			"The problem",
			"Traffic fell from 500–700 to 150–300 Google visitors a day after a Magento upgrade, a hosting move and a URL restructure on 21 January 2025"
		],
		[
			"Services",
			[
				"Migration recovery, ",
				{
					"text": "technical SEO",
					"href": "/technical-seo-services/"
				},
				", index clean-up, on-page SEO, backlink audit and disavow, Core Web Vitals consulting, ",
				{
					"text": "Magento development",
					"href": "/magento-development-services/"
				}
			]
		],
		[
			"Engagement",
			"March 2025 to January 2026 (completed), on a 15-hour-a-month plan"
		],
		[
			"Who did what",
			"Icecube Digital diagnosed the problems, specified every fix and produced the on-page work. Shooting Stuff’s webmaster and developer deployed changes on the live site."
		]
	]
};

const SECTIONS = [
	{
		"title": "What happened in January 2025",
		"eyebrow": "The Problem",
		"blocks": [
			{
				"t": "p",
				"parts": "On 21 January 2025, Shooting Stuff upgraded its store from Magento 2.4.6 to 2.4.7 and moved it to a new hosting provider. The team used the same release to tidy up the URL structure:"
			},
			{
				"t": "ul",
				"items": [
					"“.html” was removed from every product and category URL",
					"“www” was dropped from the domain",
					"old, untidy URLs left over from the previous version were deleted"
				]
			},
			{
				"t": "p",
				"parts": "Nothing else changed: the same products, descriptions and category copy."
			},
			{
				"t": "p",
				"parts": "Afterwards the team did the things most migration guides recommend. They generated new sitemaps and submitted them in Search Console, created URL rewrites from every old .html address, added canonical tags to all pages, fixed the Google Analytics data stream, asked Google to recrawl the sitemap and ran regular Ahrefs audits."
			},
			{
				"t": "p",
				"parts": "Traffic fell anyway. Before the upgrade the site was getting 500–700 visitors a day from Google. Within two weeks GA4 was showing 150–250. By early March, seven weeks later, it had only crept back to 200–300 a day."
			},
			{
				"t": "fig",
				"n": 1,
				"caption": "Shooting Stuff’s GA4 daily active users, December 2024 to March 2025. The drop starts with the 21 January release; the arrow was added by the client.",
				"file": "shooting-stuff-ga4-traffic-drop-jan-2025.jpg",
				"alt": "GA4 chart showing Shooting Stuff daily users falling from about 700 to about 200 after the January 2025 Magento migration"
			},
			{
				"t": "p",
				"parts": "Rankings fell even harder. Semrush shows the site going from about 640 ranking keywords to about 190 within days of the release."
			},
			{
				"t": "table",
				"head": [
					"Metric",
					"Before (Dec 2024 – 20 Jan 2025)",
					"Low point (late Jan – Mar 2025)",
					"Change"
				],
				"rows": [
					[
						"Google visitors per day (GA4)",
						"500–700",
						"150–250 in early Feb; 200–300 by March",
						"roughly −60%"
					],
					[
						"Ranking keywords, South Africa (Semrush)",
						"≈640",
						"≈190 (late January)",
						"−70%"
					],
					[
						"Indexed pages (Search Console)",
						"6,286",
						"≈3,000 (late January)",
						"about −50%"
					],
					[
						"Known pages not indexed (Search Console)",
						"33,271",
						"163,030 (8 March)",
						"×4.9"
					]
				]
			}
		]
	},
	{
		"title": "“Can we first address our current concerns?”",
		"eyebrow": "The Brief",
		"blocks": [
			{
				"t": "p",
				"parts": "Shooting Stuff had come to us for SEO, and on 10 March 2025 we sent over keyword research covering 45 priority terms. The next day their webmaster wrote back asking us to change course:"
			},
			{
				"t": "quote",
				"text": "Can we first address our current concerns regarding post-Magento upgrade traffic? Before we start addressing optimising SEO?",
				"cite": "Webmaster, Shooting Stuff, 11 March 2025"
			},
			{
				"t": "p",
				"parts": "They had turned down a standard SEO package for exactly this reason. New keywords weren’t going to fix a drop that started the day every URL changed, and they were right."
			},
			{
				"t": "p",
				"parts": "We switched the plan that day. Nitin went through the site a second time and had the first findings back to them by that evening. From then on the rule for the project was simple: find out what broke and fix it, then optimize."
			}
		]
	},
	{
		"title": "Ruling out the usual suspects",
		"eyebrow": "The Diagnosis",
		"blocks": [
			{
				"t": "p",
				"parts": "Their first questions are the ones most store owners ask after a drop. Was it the January core update? Was Google penalizing the site? Was it the keywords?"
			},
			{
				"t": "p",
				"parts": "Most of the answers were already in the data:"
			},
			{
				"t": "ul",
				"items": [
					[
						{
							"bold": "Timing."
						},
						" The drop started on the day of the release. Google’s December 2024 core and spam updates had finished rolling out by the end of December, and the March 2025 core update didn’t start until 13 March. Nothing on Google’s side lined up with 21 January."
					],
					[
						{
							"bold": "Shape."
						},
						" Algorithm updates tend to move rankings over days or weeks. This was a cliff within 48 hours."
					],
					"Content. Nothing on the pages had changed. The same pages had been ranking the week before.",
					[
						{
							"bold": "Indexing."
						},
						" Search Console showed Google’s picture of the site changing sharply from the day of the migration."
					]
				]
			},
			{
				"t": "fig",
				"n": 2,
				"caption": "Page indexing in Search Console on migration day and six weeks later.",
				"file": "shooting-stuff-gsc-indexing-migration-day-vs-6-weeks.png",
				"alt": "Search Console page indexing: 33,271 pages not indexed on migration day rising to 163,030 six weeks later"
			},
			{
				"t": "p",
				"parts": "On migration day, Search Console listed 6,286 indexed pages and 33,271 pages that Google knew about but hadn’t indexed. Six weeks later the second number was 163,030. The shop hadn’t gained 130,000 pages in six weeks, so something was generating URLs."
			}
		]
	},
	{
		"title": "What we found: five problems working against each other",
		"eyebrow": "Root Causes",
		"blocks": [
			{
				"t": "h2",
				"text": "1. The www redirect was temporary"
			},
			{
				"t": "p",
				"parts": "The move from www to non-www had been set up as a 302 redirect. A 302 tells Google a move is temporary, so it has no reason to pass the old address’s ranking signals to the new one. Years of links and history pointing at www.shootingstuff.co.za were effectively left behind."
			},
			{
				"t": "h2",
				"text": "2. Redirect chains, and some top pages returning 404"
			},
			{
				"t": "p",
				"parts": "The www change and the .html change were handled in two different places, so many old URLs took two or three hops to reach their final page:"
			},
			{
				"t": "code",
				"text": "www.shootingstuff.co.za/restrictions_on_ammunition → shootingstuff.co.za/restrictions_on_ammunition → shootingstuff.co.za/buying-ammunition"
			},
			{
				"t": "p",
				"parts": "Shooting Stuff’s team explained why. The www redirect ran at server level, while the .html redirects were Magento URL rewrites, which only see the part of the address after the domain. Removing the rewrites would have turned every old .html URL into a 404."
			},
			{
				"t": "p",
				"parts": "We also took the site’s top pages from before the migration and checked each one. Several went through multiple redirects or returned a 404 outright, so the pages with the most history were losing the most."
			},
			{
				"t": "h2",
				"text": "3. More than 130,000 filter URLs competing for Google’s attention"
			},
			{
				"t": "p",
				"parts": "Magento’s layered navigation creates a new URL for every filter combination. Select a handful of brands and a caliber and you get an address like this:"
			},
			{
				"t": "code",
				"text": "shootingstuff.co.za/shooting-gear?brand=732,807,869,896,907,908,932,965,1004,1054,1078&cartridge_calibre=1563"
			},
			{
				"t": "p",
				"parts": "With thousands of products and dozens of brands, those combinations run into six figures. Before the migration a crawler could reach about 40,000 URLs on the site. Afterwards it was about 170,000."
			},
			{
				"t": "p",
				"parts": "Google was spending its crawl time on near-identical filter pages instead of finding and re-indexing the new product and category URLs. By April, 128,351 URLs sat under “Alternate page with proper canonical tag”. The indexed count had climbed from about 7,500 to more than 30,000, most of it parameter URLs, and “Crawled – currently not indexed” hit 132,000 at the end of the month."
			},
			{
				"t": "fig",
				"n": 3,
				"caption": "Filter URLs being indexed by Google (Search Console, April 2025).",
				"file": "shooting-stuff-filter-urls-indexed.png",
				"alt": "Search Console list of Magento layered navigation filter URLs being indexed by Google"
			},
			{
				"t": "fig",
				"n": 4,
				"caption": "Search Console’s “Why pages aren’t indexed” report, April 2025. Canonicalized filter pages, robots-blocked URLs and migration 404s dominate.",
				"file": "shooting-stuff-gsc-why-pages-not-indexed-apr-2025.jpg",
				"alt": "Search Console report on why pages aren’t indexed, led by 128,351 alternate pages with canonical tags"
			},
			{
				"t": "h2",
				"text": "4. The same shop on two domains, plus five open subdomains"
			},
			{
				"t": "p",
				"parts": "Shooting Stuff also owns shooting-stuff.co.za, with a hyphen. It runs the same theme and content, minus the regulated products. After the upgrade it was opened to crawling in the hope of adding visibility. In practice it gave Google two copies of most pages to choose between."
			},
			{
				"t": "p",
				"parts": "Five non-production subdomains, including development and staging copies of the store, were also open to Google, which added yet more duplicates."
			},
			{
				"t": "h2",
				"text": "5. A sitemap full of noise"
			},
			{
				"t": "p",
				"parts": "A sitemap should be a clean list of the pages you want indexed. This one included duplicate URLs and image entries, so it was giving Google mixed signals about which pages mattered."
			},
			{
				"t": "h2",
				"text": "Smaller issues that were holding pages back"
			},
			{
				"t": "p",
				"parts": "With the big problems under control, the audits kept turning up page-level issues that limited how well individual products and categories could rank:"
			},
			{
				"t": "ul",
				"items": [
					"Product descriptions copied word for word from overseas suppliers’ websites",
					"Meta tags generated from one template across about 4,700 products: “Product Name | Category Name | Shooting Stuff”, with the description “Looking for Product Name? Shooting Stuff has a large range of products and accessories. Buy online today!”",
					"Near-identical pages for size and caliber variants (reloading die bushings that differed only by inch value, for example), before configurable products were set up",
					"Missing H1s, duplicate H2s, missing image ALT text, and more than 1,200 meta titles over 60 characters",
					"Core Web Vitals: 904 URLs rated “Poor” on both mobile and desktop, mostly on LCP and CLS (August 2025)"
				]
			}
		]
	},
	{
		"title": "The fix, in the order we did it",
		"eyebrow": "Our Solution",
		"blocks": [
			{
				"t": "p",
				"parts": "The order mattered as much as the fixes. Redirect and duplicate-content problems leak ranking signals every day they stay live, so they went first, and page-level improvements came after. We worked on a copy of the live store, and Shooting Stuff’s webmaster and developer deployed each change on the live site."
			},
			{
				"t": "phases",
				"phases": [
					{
						"title": "1. Stop the leak",
						"when": "March 2025",
						"items": [
							"Changed the www → non-www redirect from 302 to 301",
							"Supplied a new robots.txt that stops filter and parameter URLs being crawled (live by 25 March)",
							"Regenerated the sitemap without duplicates and image entries",
							"Closed the hyphenated domain to crawling and indexing",
							"Removed the five non-production subdomains from Google with Search Console’s Removals tool (24 March), then noindexed and disallowed them so the removals wouldn’t need renewing",
							"Collapsed redirect chains: working from the full export of 301s and chains, we removed the intermediate redirects so each old URL goes straight to its final page from the redirect table (fixes live by 4 April)",
							"Remapped the top pre-migration pages that were chaining or returning 404s, as the first priority"
						]
					},
					{
						"title": "2. Clean up the index",
						"when": "April – June 2025",
						"items": [
							"Traced the rise in indexed pages (about 6,000 to 17,000 by early April) to parameter URLs and blocked them",
							"Specified “noindex, follow” for filtered category pages, so Google can still follow links to products without indexing every filter combination",
							"Recommended a 301 redirect from the hyphenated domain to the main site once it was no longer needed",
							"Advised on canonicals for configurable products (the parent product as canonical) and on a Magento SEO extension for product schema, to deal with Merchant listing warnings in Search Console"
						]
					},
					{
						"title": "3. Fix pages at scale",
						"when": "March 2025 – January 2026",
						"items": [
							"Researched and mapped 45 priority keywords (10 March 2025)",
							"Delivered the first on-page fix list on 28 March: missing H1s, duplicate H2s, duplicate descriptions, descriptions under 70 characters, missing ALT text and attributes",
							"Wrote new meta titles and heading tags for key pages (24 April)",
							"Advised rewriting supplier descriptions, and set a title format with the brand at the end, under 65 characters",
							"Sent monthly Screaming Frog issue lists from June. Where Shooting Stuff wanted to write copy in-house, we supplied the URLs, character limits and target keywords and their team wrote the text",
							"Rewrote 1,209 over-length meta titles and 716 meta descriptions, product by product, between August 2025 and January 2026"
						]
					},
					{
						"title": "4. Errors and index validation",
						"when": "August 2025 – January 2026",
						"items": [
							"Matched 639 URLs returning 404 to their most relevant live pages for redirects",
							"Fixed 189 URLs stuck in “Crawled – currently not indexed”, then resubmitted and validated them in Search Console",
							"Ran monthly crawl checks to catch new errors as products were added and removed",
							"Wrote a Core Web Vitals brief for the developer covering LCP and CLS: above-the-fold image compression, lazy loading, server response and CDN, deferring unused CSS and JavaScript, font-display: swap, and fixed dimensions for images and embeds"
						]
					},
					{
						"title": "5. Backlink clean-up",
						"when": "October 2025 – January 2026",
						"items": [
							"Investigated a spike in US traffic and a batch of strange backlinks that Shooting Stuff spotted in Ahrefs",
							"Confirmed the same auto-generated spam domains in our own tools, explained what they were, disavowed the low-quality links through Google’s Disavow tool and kept monitoring"
						]
					}
				]
			},
			{
				"t": "fig",
				"n": 5,
				"caption": "Indexed pages in Search Console, March to June 2025. Filter URLs and staging copies inflated the index to about 31,000 pages. Once phase 2 was complete it settled at about 3,200 real pages.",
				"file": "shooting-stuff-gsc-indexed-pages-cleanup-mar-jun-2025.jpg",
				"alt": "Indexed pages rising to about 31,000 because of duplicate URLs, then falling after the clean-up"
			},
			{
				"t": "p",
				"parts": "When the indexed count fell in June, Shooting Stuff asked whether they should be worried. They shouldn’t. Most of the pages that disappeared were copies from the development subdomain we had just shut out, and the index was finally reflecting the real shop."
			},
			{
				"t": "h2",
				"text": "Beyond SEO: a small Magento extension for shoppers"
			},
			{
				"t": "p",
				"parts": "In August 2025 Shooting Stuff asked for help with something customers kept phoning about. Configurable product dropdowns didn’t show which sizes or colors were in stock, or which were on backorder with a six-week wait. Shoppers would order expecting next-day delivery and then call to ask where their parcel was."
			},
			{
				"t": "p",
				"parts": "We scoped a stand-alone extension that shows stock quantity and status (In Stock, Out of Stock, Backorderable) inside the dropdown. It works with their existing Magento backorder settings and was to be tested on their development site before going live. We came back with the scope one working day after their request, and they approved the build in September 2025. Because our Magento developers sit in the same team as our SEO lead, they didn’t need to find a second agency."
			}
		]
	},
	{
		"title": "How we worked with Shooting Stuff’s team",
		"eyebrow": "Collaboration",
		"blocks": [
			{
				"t": "ul",
				"items": [
					"15 hours a month was the whole budget. Each month we spent it on whatever would move traffic most, and reported the hours.",
					"When the March hours ran out halfway through the redirect research, the client asked us to keep going rather than wait for April:"
				]
			},
			{
				"t": "quote",
				"text": "We don’t want to halt work for the month if the hours are finished before the month is complete.",
				"cite": "Webmaster, Shooting Stuff, 28 March 2025"
			},
			{
				"t": "ul",
				"items": [
					"We answered inside their own emails, point by point and color-coded, so decisions didn’t get lost in long threads. Questions ranged from “why are pages blocked by robots.txt still indexed?” to “should every Magento page title match its meta title?” (No: different titles let you target more keywords.)",
					"We validated fixes in Search Console instead of just marking them done. In June 2025 their webmaster wrote:"
				]
			},
			{
				"t": "quote",
				"text": "Thank you for all the validations you are submitting to Google on the not indexed pages, seems promising that we are starting to pass these validations.",
				"cite": "Webmaster, Shooting Stuff, 5 June 2025"
			}
		]
	},
	{
		"title": "The results",
		"eyebrow": "Results",
		"blocks": [
			{
				"t": "h2",
				"text": "Back to pre-migration traffic within five months"
			},
			{
				"t": "p",
				"parts": "By August 2025 the site was averaging 634 Google clicks a day, inside the 500–700 range it had before the migration. (August 2025 is the earliest month Search Console still holds, because it only keeps 16 months of data.) Ranking keywords had climbed back to about 600."
			},
			{
				"t": "p",
				"parts": "The growth carried on after we handed over on 15 January 2026. From February to September 2026 the site averaged 787 clicks a day, peaking at 849 a day in March. Its best single day was 15 September 2026, with 1,256 clicks."
			},
			{
				"t": "fig",
				"n": 6,
				"caption": "Semrush ranking keywords for shootingstuff.co.za (South Africa, desktop, all time; generated 25 December 2026). Semrush’s “traffic” figure is a model estimate; actual Google clicks are in Figure 7.",
				"file": "shooting-stuff-semrush-ranking-keywords-all-time.png",
				"alt": "Semrush chart of Shooting Stuff ranking keywords: January 2025 drop and recovery to an all-time high above 1,000"
			},
			{
				"t": "fig",
				"n": 7,
				"caption": "Average daily Google clicks by month, from Search Console. August 2025 starts on the 12th and December 2026 runs to the 24th. The gray bands show the client’s own pre-migration and low-point figures.",
				"file": "shooting-stuff-gsc-average-daily-clicks-by-month.png",
				"alt": "Bar chart of average daily Google clicks by month, August 2025 to December 2026, peaking at 849 in March 2026"
			},
			{
				"t": "h2",
				"text": "The full journey"
			},
			{
				"t": "table",
				"head": [
					"Metric",
					"Before (pre-Jan 2025)",
					"Low point (Feb – Mar 2025)",
					"Handover (Jan 2026)",
					"December 2026"
				],
				"rows": [
					[
						"Ranking keywords (Semrush)",
						"≈640",
						"≈190",
						"≈760",
						"≈1,020"
					],
					[
						"Daily Google traffic",
						"500–700 visitors",
						"150–300 visitors",
						"727 clicks (January average)",
						"742 clicks (11-month average)"
					],
					[
						"Priority keywords in top 10 (of 45)",
						"–",
						"21",
						"29",
						"30"
					],
					[
						"Priority keywords in top 3 (of 45)",
						"–",
						"3",
						"11",
						"17"
					],
					[
						"Search queries ranking in the top 10 (28 days)",
						"–",
						"9,529 (Aug 2025)",
						"14,731",
						"18,120+"
					]
				]
			},
			{
				"t": "h2",
				"text": "Holding the gains after handover"
			},
			{
				"t": "table",
				"head": [
					"Period (Google Search Console)",
					"Clicks per day",
					"Impressions per day",
					"Average position"
				],
				"rows": [
					[
						"During the engagement (12 Aug 2025 – 15 Jan 2026)",
						"613",
						"8,630",
						"8.2"
					],
					[
						"11 months after handover (16 Jan – 24 Dec 2026)",
						"742 (+21%)",
						"11,013 (+28%)",
						"7.7"
					],
					[
						"February – September 2026",
						"787 (+28%)",
						"11,505 (+33%)",
						"7.4"
					],
					[
						"Best 28 days (from 7 April 2026)",
						"852",
						"–",
						"–"
					],
					[
						"Same 135 days, a year apart (12 Aug – 24 Dec, 2025 vs 2026)",
						"608 → 659 (+8%)",
						"8,299 → 9,516 (+15%)",
						"8.4 → 8.6"
					]
				]
			},
			{
				"t": "p",
				"parts": "In the 11 months after handover the site earned 254,526 clicks from Google and 3.78 million impressions."
			},
			{
				"t": "h2",
				"text": "Priority keywords"
			},
			{
				"t": "fig",
				"n": 8,
				"caption": "How many of the 45 priority keywords ranked in Google’s top 10 and top 3 at each checkpoint.",
				"file": "shooting-stuff-priority-keywords-top10-top3.png",
				"alt": "Bar chart showing priority keywords in Google’s top 10 rising from 21 to 30 and in the top 3 from 3 to 17"
			},
			{
				"t": "table",
				"head": [
					"Keyword",
					"Monthly searches",
					"10 Mar 2025 (start)",
					"Dec 2025 – Jan 2026 (handover)",
					"Nov – Dec 2026"
				],
				"rows": [
					[
						"shooting stuff",
						"2,400",
						"1",
						"1.4",
						"1.2"
					],
					[
						"shooting stuff centurion",
						"110",
						"3",
						"1.0",
						"1.0"
					],
					[
						"9mm pistol",
						"1,300",
						"18",
						"3.5",
						"3.0"
					],
					[
						"handguns for sale",
						"720",
						"Not ranking",
						"10.0",
						"3.1"
					],
					[
						"firearm for sale",
						"2,900",
						"Not ranking",
						"12.8",
						"11.7"
					],
					[
						"reloading equipment south africa",
						"70",
						"15",
						"1.9",
						"2.9"
					],
					[
						"riflex powder",
						"110",
						"8",
						"2.2",
						"2.0"
					],
					[
						"dillon xl750",
						"110",
						"7",
						"7.1",
						"6.3"
					],
					[
						"firearm parts",
						"50",
						"8",
						"4.5",
						"3.4"
					],
					[
						"6.5 creedmoor ammo",
						"30",
						"14",
						"23.0",
						"9.9"
					],
					[
						"small pistol primers",
						"10",
						"9",
						"1.5",
						"1.5"
					],
					[
						"shotgun primers",
						"10",
						"9",
						"3.4",
						"1.1"
					],
					[
						"reloading components",
						"10",
						"16",
						"8.5",
						"3.0"
					],
					[
						"online gun shop south africa",
						"720",
						"9",
						"10.0",
						"14.4 (down)"
					],
					[
						"revolver online",
						"90",
						"6",
						"–",
						"17.2 (down)"
					]
				]
			},
			{
				"t": "p",
				"parts": "Monthly searches are from the March 2025 keyword research. Positions after March 2025 are Search Console averages over 28 days. Across all 45 priority terms, 29 improved, 4 declined and 2 held steady; the remaining 10 low-volume terms had no impressions in the latest window."
			},
			{
				"t": "p",
				"parts": "Semrush’s desktop data for Google.co.za (December 2026) shows Shooting Stuff at #1 for “guns” (9,900 monthly searches), “pistol price list” (1,600), “range bag”, “case trimmer”, “cz 75 for sale”, “shot timer”, “ar 10” and “large rifle primers”. It is #2 for “9mm pistol” (2,900), “9mm gun”, “shooting targets” and “reloading equipment”."
			},
			{
				"t": "p",
				"parts": "The duplicate domain is no longer competing either. Over the 16 months Search Console holds, shooting-stuff.co.za earned 77 clicks, against 350,792 for the main site."
			}
		]
	},
	{
		"title": "Almost a year later: what the data shows now",
		"eyebrow": "The Honest Update",
		"blocks": [
			{
				"t": "p",
				"parts": "A recovery doesn’t hold on autopilot, and we would rather show you the whole picture."
			},
			{
				"t": "p",
				"parts": "Since October 2026, clicks have settled at about 613 a day. That is the same level as when we handed over, still two to three times the low point. Over the last 28 days (to 23 December 2026), though, average position has slipped from 7.3 to 9.6 and click-through rate has fallen from around 7% to 5.4%."
			},
			{
				"t": "p",
				"parts": "Part of that is Google itself. AI Overviews now appear on many of the site’s commercial searches; Semrush shows them on “9mm pistol”, “pistol price list” and “glock price”, among others, and they take clicks from every result on the page. Part of it is time: the site has had no SEO work for 11 months, and a slow slide in positions is exactly what a quarterly technical audit is designed to catch."
			},
			{
				"t": "p",
				"parts": "The foundations held. There has been no return to the 2025 low, and ranking keywords are at an all-time high. But this is why we recommend ongoing monitoring once any recovery project ends."
			}
		]
	},
	{
		"title": "Ten lessons for any store planning a migration",
		"eyebrow": "Lessons",
		"blocks": [
			{
				"t": "p",
				"parts": "Most of what went wrong at Shooting Stuff is avoidable. If you’re planning a Magento upgrade, a replatform or a URL change, check these before launch day:"
			},
			{
				"t": "ul",
				"items": [
					"Map every old URL to its final new URL. One 301, no chains. Test the map with a crawler on staging.",
					"Use 301s for permanent moves, including host changes such as www to non-www. A 302 holds back ranking signals.",
					"Change as few URL rules at once as you can. If you must combine them, as Shooting Stuff did with “.html” and “www”, make sure one redirect table covers the full old address.",
					"Export your top pages before launch, by clicks and by revenue, and test every one of them on launch day.",
					"Keep filter and parameter URLs out of the index with robots.txt, “noindex, follow” and canonicals, configured before Google ever sees them.",
					"Lock down development and staging sites with a password or noindex. Never leave them crawlable.",
					"Don’t run a second domain with the same content. Redirect it to the main site.",
					"Submit a sitemap of canonical, indexable pages only: no duplicates, redirects or image clutter.",
					"Benchmark Search Console and GA4 the week before launch, and annotate launch day.",
					"Watch Page indexing in Search Console daily for the first month. A sudden rise in “not indexed” pages is the earliest warning you’ll get."
				]
			}
		]
	},
	{
		"title": "Why stores call Icecube Digital when traffic drops",
		"eyebrow": "Why Icecube Digital",
		"blocks": [
			{
				"t": "p",
				"parts": "Plenty of agencies offer SEO. Here is what Shooting Stuff got from us that most packages don’t include."
			},
			{
				"t": "ul",
				"items": [
					"Diagnosis before a package. We didn’t push a standard SEO retainer onto a technical problem. When the client asked us to fix the drop first, we changed the plan the same day.",
					"Magento know-how in the same team. Layered navigation, URL rewrites, configurable products, canonical settings: we understood why Magento was producing these problems and how to fix them properly, and we could build an extension when shoppers needed one.",
					"Fixes in order of impact. Redirects and duplicates first, page tweaks later. That is how you recover traffic in months rather than years.",
					"Proof from Google’s own data. Fixes were validated in Search Console, and the results above come from first-party data, not tool estimates alone.",
					"We fit around your team. Shooting Stuff’s webmaster and developer deployed our specifications. If you don’t have developers, our team can do the work.",
					"Results that didn’t need a big budget. All of this was done on 15 hours a month.",
					"Straight answers. We told the client when something wasn’t a problem (a “Blocked by robots.txt” notice, or a smaller indexed-page count), which saved them time and worry."
				]
			}
		]
	},
	{
		"title": "Frequently asked questions",
		"eyebrow": "FAQ",
		"blocks": [],
		"faq": [
			{
				"question": "How long does it take to recover traffic after a website migration?",
				"answer": "It depends on what went wrong and how quickly fixes go live. At Shooting Stuff the first fixes were live in late March 2025, and traffic was back at its pre-migration level by August, about five months later. New highs followed within a year. Recoveries are faster when redirect and duplicate-content problems are fixed first."
			},
			{
				"question": "Was Shooting Stuff hit by a Google algorithm update?",
				"answer": "No. The drop began on the day of the Magento release, weeks after Google’s December 2024 updates had finished and seven weeks before the March 2025 core update. The cause was technical: temporary redirects, redirect chains, filter URLs flooding the index and duplicate copies of the site."
			},
			{
				"question": "Why was a smaller number of indexed pages a good sign?",
				"answer": "Because most of the indexed pages being removed were duplicates: filter-combination URLs and copies of the store on a development subdomain. Once they were gone, Google could concentrate on Shooting Stuff’s real product and category pages."
			},
			{
				"question": "Do you need admin access to our live store?",
				"answer": "Not necessarily. For Shooting Stuff we worked on a development copy of the live site and supplied exact specifications, and their team deployed the changes. If you’d prefer us to handle deployment, we can do that too."
			},
			{
				"question": "Can you work alongside our in-house developer?",
				"answer": "Yes. That was the set-up here. We diagnose, prioritize and specify; your developer implements; we validate the result in Search Console."
			},
			{
				"question": "What does a traffic-drop investigation cover?",
				"answer": "A dated timeline of the drop matched against releases and Google updates, Search Console and GA4 analysis, a full crawl, a redirect and 404 audit, an index coverage review, a duplicate-content check and a backlink review. You get a prioritized list of fixes, starting with the ones that recover the most traffic."
			}
		]
	}
];

const CTA = {
	"title": "Lost traffic after a migration, redesign or Google update?",
	"text": "Tell us your site and the date things changed. Nitin and the team will look at the data, tell you what we think happened and what we would fix first.",
	"button": "Talk to our SEO team"
};

const NOTE = "About the data. Search Console figures come from Shooting Stuff’s property (daily data from 12 August 2025 to 24 December 2026). Figures before August 2025 are from the client’s GA4 and Search Console screenshots shared during the project and from their written traffic report of 11 March 2025. Semrush figures use the South Africa database (desktop); counts for intermediate dates are read from Semrush’s chart and rounded. GA4 visitors and Search Console clicks are different measures and are labeled wherever they appear.";

// ---------------------------------------------------------------------------
// Presentational helpers
// ---------------------------------------------------------------------------

/** Plain text, or a parts array of strings, { bold } and { text, href }. */
function Rich({ parts }) {
  if (typeof parts === "string") return parts;
  return parts.map((part, i) =>
    typeof part === "string" ? (
      <span key={i}>{part}</span>
    ) : part.bold ? (
      <strong key={i} className="font-semibold text-white">{part.bold}</strong>
    ) : (
      <a key={i} href={part.href} {...linkAttrs(part.href)} className="font-semibold text-primary underline">
        {part.text}
      </a>
    )
  );
}

const plain = (parts) =>
  typeof parts === "string" ? parts : parts.map((p) => (typeof p === "string" ? p : p.bold || p.text)).join("");

const SectionHeading = ({ eyebrow, children }) => (
  <div className="mb-8 animate fadeUp xl:mb-12">
    {eyebrow && <p className="mb-2 font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>}
    <h2 className="mb-0 font-36 font-semibold leading-tight">{children}</h2>
  </div>
);

const Shot = ({ src, alt }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    className="w-full rounded-xl border border-white/10 bg-black-light object-cover"
  />
);

function DataTable({ head, rows, compact = false }) {
  const pad = compact ? "px-3 py-2 text-sm" : "px-4 py-4 lg:px-6";
  return (
    <div className="animate fadeUp mt-6 mb-6 overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full border-collapse text-left align-top" style={{ minWidth: compact ? 0 : 640 }}>
        <thead>
          <tr className="bg-white/[0.06]">
            {head.map((h) => (
              <th key={h} className={`border-b border-white/10 ${pad} font-semibold text-white`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="odd:bg-white/[0.02]">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border-b border-white/[0.06] ${pad} align-top text-white/75 ${
                    j === 0 ? "font-semibold text-white" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Phases({ phases }) {
  return (
    <div className="mt-8 mb-8 space-y-4">
      {phases.map((ph) => (
        <div
          key={ph.title}
          className="animate fadeUp grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-black-light p-6 lg:grid-cols-3 lg:gap-8 lg:p-8"
        >
          <div>
            <h3 className="mb-1 font-24 font-semibold leading-tight">{ph.title}</h3>
            <p className="mb-0 font-semibold text-primary">{ph.when}</p>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-white/75 marker:text-primary lg:col-span-2">
            {ph.items.map((it, i) => (
              <li key={i}>
                <Rich parts={it} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** One figure: click opens the full-size image in a new tab (charts have small type). */
function Figure({ b }) {
  const src = `${IMG}/${b.file}`;
  return (
    <figure className="animate fadeUp">
      <a href={src} target="_blank" rel="noopener noreferrer" title="Open full size">
        <Shot src={src} alt={b.alt} />
      </a>
      <figcaption className="mt-3 text-sm text-white/60">
        <span className="font-semibold text-white/80">Figure {b.n}:</span> {b.caption}
      </figcaption>
    </figure>
  );
}

const TEXT_BLOCKS = ["p", "ul", "code", "quote"];

/**
 * Lays a section's blocks out for a half-text / half-image design. A figure (or a
 * run of consecutive figures) is paired with the text right before it; when there
 * is none, with the paragraph right after it (or, when a table follows, the table
 * goes full width and the figure sits beside the paragraphs after the table); otherwise it stands alone.
 * Two or more figures in a row go side by side under full-width text.
 */
function layoutBlocks(blocks) {
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.t !== "fig") {
      out.push({ kind: "block", b });
      continue;
    }
    const figs = [b];
    while (blocks[i + 1] && blocks[i + 1].t === "fig") figs.push(blocks[++i]);
    if (figs.length > 1) {
      // Several figures: the text stays full width and the figures sit side by side.
      out.push({ kind: "figs", figs });
      continue;
    }
    const texts = [];
    while (out.length && out[out.length - 1].kind === "block" && TEXT_BLOCKS.includes(out[out.length - 1].b.t)) {
      texts.unshift(out.pop().b);
    }
    if (!texts.length && blocks[i + 1] && blocks[i + 1].t === "p") texts.push(blocks[++i]);
    if (!texts.length && blocks[i + 1] && blocks[i + 1].t === "table") {
      // Table full width, then the figure beside the paragraphs that follow it.
      out.push({ kind: "block", b: blocks[++i] });
      const after = [];
      while (blocks[i + 1] && blocks[i + 1].t === "p") after.push(blocks[++i]);
      if (after.length) out.push({ kind: "split", texts: after, figs });
      else out.push({ kind: "block", b });
      continue;
    }
    if (texts.length) out.push({ kind: "split", texts, figs });
    else out.push({ kind: "block", b });
  }
  return out;
}

function Block({ b }) {
  switch (b.t) {
    case "p":
      return (
        <p className="mb-4 max-w-5xl text-white/75">
          <Rich parts={b.parts} />
        </p>
      );
    case "ul":
      return (
        <ul className="mb-6 max-w-5xl list-disc space-y-2 pl-5 text-white/75 marker:text-primary">
          {b.items.map((it, i) => (
            <li key={i}>
              <Rich parts={it} />
            </li>
          ))}
        </ul>
      );
    case "h2": {
      const m = b.text.match(/^(\d+)\.\s+(.*)$/);
      return (
        <h3 className="mb-4 mt-10 font-24 font-semibold leading-tight">
          {m && <span className="mr-2 text-primary">{m[1]}.</span>}
          {m ? m[2] : b.text}
        </h3>
      );
    }
    case "code":
      return (
        <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-all" }} className="my-4 max-w-5xl overflow-x-auto rounded-xl border border-white/10 bg-black-light p-4 text-sm text-white/80">
          {b.text}
        </pre>
      );
    case "quote":
      return (
        <blockquote className="mt-6 mb-6 max-w-4xl border-l-2 border-primary bg-black-light p-6 lg:p-8">
          <p className="mb-3 text-lg italic text-white/90">&ldquo;{b.text}&rdquo;</p>
          <footer className="font-semibold text-white/60">{b.cite}</footer>
        </blockquote>
      );
    case "fig":
      return (
        <div className="mt-8 mb-8 max-w-3xl">
          <Figure b={b} />
        </div>
      );
    case "table":
      return <DataTable head={b.head} rows={b.rows} />;
    case "phases":
      return <Phases phases={b.phases} />;
    default:
      return null;
  }
}

/** Numbered cards (lessons) or bold-lead-in cards (why Icecube). */
function CardList({ items, numbered }) {
  return (
    <div className="grid grid-cols-1 gap-space-mini md:grid-cols-2">
      {items.map((it, i) => {
        const lead = !numbered && Array.isArray(it) && it[0] && it[0].bold ? it[0].bold : null;
        const rest = lead ? it.slice(1) : it;
        return (
          <div key={i} className="animate fadeUp rounded-xl border border-white/10 bg-black-light p-6 lg:p-8">
            {numbered && <p className="mb-2 font-36 font-bold text-primary"><small>{String(i + 1).padStart(2, "0")}</small></p>}
            {lead && <h3 className="mb-3 font-24 font-semibold leading-tight">{lead}</h3>}
            <p className="mb-0 text-white/75">
              <Rich parts={typeof rest === "string" ? rest : lead ? [rest[0].replace(/^\s+/, ""), ...rest.slice(1)] : rest} />
            </p>
          </div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Metadata + JSON-LD (all defined in this file — no CMS)
// ---------------------------------------------------------------------------

export const metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: canonicalUrl(URI) },
  openGraph: {
    type: "article",
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: `${SITE}${URI}`,
    images: [`${SITE}${IMG}/shooting-stuff-semrush-ranking-keywords-all-time.png`],
  },
  twitter: { card: "summary_large_image", title: META_TITLE, description: META_DESCRIPTION },
};

const FAQ_SECTION = SECTIONS.find((s) => s.faq);

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${SITE}${URI}#article`,
      headline: INTRO.title,
      description: META_DESCRIPTION,
      image: `${SITE}${IMG}/shooting-stuff-semrush-ranking-keywords-all-time.png`,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      mainEntityOfPage: `${SITE}${URI}`,
      author: { "@type": "Person", name: "Nitin Devle", jobTitle: "Digital Marketing Manager" },
      publisher: { "@type": "Organization", name: "Icecube Digital", url: SITE },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}${URI}#faq`,
      mainEntity: FAQ_SECTION.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: plain(f.answer) },
      })),
    },
  ],
};

export default function ShootingStuffCaseStudy() {
  let splitCount = 0;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <CaseStudyBanner title={CLIENT} />

        {/* The whole case study is ONE section, so there are no big gaps between parts. */}
        <section className="full-section">
          <div className="container">
            {/* Intro: summary, headline numbers and the project facts */}
            <div className="animate fadeUp">
              <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-primary">{INTRO.kicker}</p>
              <h2 className="mb-4 max-w-5xl font-36 font-semibold leading-tight">{INTRO.title}</h2>
              <p className="mb-6 text-white/60">{INTRO.byline}</p>
              {INTRO.lead.map((p, i) => (
                <p key={i} className={`mb-4 max-w-5xl ${i === 0 ? "text-lg text-white/90" : "text-white/75"}`}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {INTRO.stats.map((s) => (
                <div key={s.value} className="animate fadeUp rounded-xl border border-white/10 bg-black-light/60 px-4 py-6 text-center">
                  <p className="mb-2 font-36 font-bold text-primary"><small>{s.value}</small></p>
                  <p className="mb-0 text-sm font-semibold text-white/70">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="animate fadeUp overflow-hidden rounded-xl border border-white/10">
              {INTRO.facts.map(([k, v], i) => (
                <div key={k} className={`grid grid-cols-1 gap-1 px-4 py-4 lg:grid-cols-3 lg:gap-6 lg:px-6 ${i % 2 === 0 ? "bg-white/[0.04]" : ""}`}>
                  <p className="mb-0 font-semibold text-white">{k}</p>
                  <p className="mb-0 text-white/75 lg:col-span-2">
                    <Rich parts={v} />
                  </p>
                </div>
              ))}
            </div>

            {SECTIONS.map((s) => {
              const cards = s.title.startsWith("Ten lessons") ? "numbered" : s.title.startsWith("Why stores") ? "lead" : null;
              return (
                <div key={s.title} className="mt-12 xl:mt-16">
                  <SectionHeading eyebrow={s.eyebrow}>{s.title}</SectionHeading>
                  {s.faq ? (
                    <FaqAccordion items={s.faq} />
                  ) : (
                    layoutBlocks(s.blocks).map((item, i) => {
                      if (item.kind === "split") {
                        const flip = splitCount++ % 2 === 1;
                        return (
                          <div key={i} className="mt-8 mb-8 grid grid-cols-1 items-center gap-space-mini xl:gap-space lg:grid-cols-2">
                            <div className={flip ? "lg:order-2" : ""}>
                              {item.texts.map((t, j) => (
                                <Block key={j} b={t} />
                              ))}
                            </div>
                            <div className={`space-y-6 ${flip ? "lg:order-1" : ""}`}>
                              {item.figs.map((fig) => (
                                <Figure key={fig.n} b={fig} />
                              ))}
                            </div>
                          </div>
                        );
                      }
                      if (item.kind === "figs") {
                        return (
                          <div key={i} className="mt-8 mb-8 grid grid-cols-1 items-start gap-space-mini md:grid-cols-2">
                            {item.figs.map((fig) => (
                              <Figure key={fig.n} b={fig} />
                            ))}
                          </div>
                        );
                      }
                      const b = item.b;
                      return cards && b.t === "ul" ? (
                        <CardList key={i} items={b.items} numbered={cards === "numbered"} />
                      ) : (
                        <Block key={i} b={b} />
                      );
                    })
                  )}
                </div>
              );
            })}

            {/* Closing call to action */}
            <div className="animate fadeUp mx-auto mt-12 max-w-4xl rounded-xl border border-primary/60 bg-black-light p-8 text-center lg:p-12 xl:mt-16">
              <h2 className="mb-4 font-36 font-semibold leading-tight">{CTA.title}</h2>
              <p className="mx-auto mb-8 max-w-3xl text-white/75">{CTA.text}</p>
              <Link href="/contact-us/" className="btn btn-primary">
                {CTA.button}
                <ArrowIcon />
              </Link>
            </div>
            <p className="mx-auto mt-8 max-w-5xl text-sm text-white/50">{NOTE}</p>
          </div>
        </section>

        <CaseStudyTestimonials />
        <GetQuoteSection />
        <WeServeSection />
      </main>
      <Footer />
    </>
  );
}
