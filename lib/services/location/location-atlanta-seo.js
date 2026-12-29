const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('../index').ServiceData} */
const AtlantaSeo = {
	slug: "atlanta-seo-services-company",
	pageTitle: "Atlanta SEO Services | SEO Company Focused on Leads & ROI",
	metaDescription: "Atlanta SEO services measured in leads and revenue, not rankings. Local, eCommerce and AI search SEO from a team working since 2008. Get your free SEO audit.",

	banner: {
		heading: "Atlanta SEO Services Built Around Revenue, Not Rankings",
		paragraphs: [
			"A page-one ranking that never rings your phone is a vanity metric. Icecube Digital runs SEO for Atlanta businesses the way your CFO would: every keyword we target, page we build and link we earn is tied to calls, form fills, online sales and what each one costs you. You get visibility in Google’s map pack, the organic results, AI Overviews and AI assistants like ChatGPT, reported in dollars.",
		],
		ctaLabel: "Get My Free Atlanta SEO Audit",
		ctaHref: "popup",
		formTitle: "Get Your Free SEO & Lead Audit",
		formSubtitle: "No obligation. You keep the audit whether or not you hire us.",
		formButtonLabel: "Send My Audit Request",
		btnArrow: BTN_ARROW,
	},
	
	milestone: milestoneSection,

	caseStudy: {
		eyebrow: "Atlanta SEO Results",
		title: "Measured in Sales, Not Sessions",
		subtitle: [
			"Most SEO reports lead with traffic. Ours lead with sales, because traffic only pays off when it converts. Atlanta Kilts is the clearest example: organic clicks rose 14% while organic revenue rose 107.58%.",
			"That gap came from fixing what stood between searchers and checkout: crawl and canonical errors that hid key pages, thin product content, missing schema and a mobile menu that didn’t work. The results below include stores that recovered after a Google update and one that grew after we rebuilt its site.",
		],
		postIds: [56523, 56589, 56585],
		caseStudyCtaLabel: "See All Case Studies",
		caseStudyCtaHref: "/case-studies/",
		btnArrow: BTN_ARROW,
	},

	seoAuditForm: {
		eyebrow: "Get Your Free",
		title: "Atlanta SEO & Lead-Leak Audit",
		intro: "Here’s what you’ll get, free:",
		bullets: [
			"Your map pack visibility across the metro, from Downtown and Midtown to Alpharetta and Marietta",
			"The keywords where you’re already on page two and closest to page one",
			"Where leads leak: tracking gaps, slow mobile pages, and calls or forms nobody measures",
			"Whether ChatGPT, Gemini and Google’s AI Overviews mention your business",
			"For online stores: an eCommerce SEO audit of category, product and checkout pages",
		],
		buttonLabel: "Send My Audit Request",
		image: "/assets/photos/seo-form.png",
		imageAlt: "",
	},

	information: {
		eyebrow: "Why Atlanta SEO",
		title: "Needs a Local Playbook",
		cards: [
			{
				blocks: [
					{
						type: "p",
						text: "Atlanta isn’t one market. It’s a metro of about 6.5 million people (U.S. Census Bureau, 2025) that stretches from Downtown and Midtown through Buckhead, the Perimeter and the GA-400 corridor to suburbs well beyond I-285. Google ranks local businesses on relevance, distance and prominence, so a firm that owns the map pack in Midtown can be invisible to a buyer searching from Alpharetta or Marietta. One citywide strategy for search engine optimization in Atlanta leaves most of the metro on the table.",
					},
					{
						type: "p",
						text: "The local economy shapes how people search, too. Georgia is known as “Transaction Alley” because roughly 70% of US payment transactions flow through companies with operations in the state (Georgia Department of Banking and Finance). Hartsfield-Jackson was again the world’s busiest passenger airport in 2025, and more than a dozen Fortune 500 companies are headquartered in the metro. That adds up to sophisticated B2B buyers, crowded results for broad terms, and a high bar for trust in finance, healthcare, legal and logistics searches.",
					},
					{
						type: "p",
						text: "The metro also keeps growing. The 11-county region added about 54,000 residents in a single year (Atlanta Regional Commission, 2026). New arrivals don’t have a plumber, dentist, attorney or favorite boutique yet. They search, they ask AI assistants, and they choose from what they find.",
					},
					{
						type: "p",
						text: "What this means for your SEO plan:",
					},
					{
						type: "ul",
						items: [
							"Win the map pack zone by zone, matched to where your customers are, instead of chasing one citywide ranking.",
							"Build trust signals before you chase traffic: reviews, credentials, author expertise and accurate business details, especially in finance, health and legal.",
							"Go after searches with buying intent. “Atlanta [service]” is crowded and expensive; buyers often type something more specific, like the problem, the neighborhood or the price.",
						],
					},
					{
						type: "p",
						text: "Our Atlanta SEO experts build that plan from your own data: your Search Console, your Google Ads search terms, your CRM and your competitors’ visibility. That’s why no two of our Atlanta strategies look the same.",
					},
				],
			},
		],
		ctaLabel: "Map My Atlanta Search Opportunity",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	achievements: achievementsSection,

	leftIconBox: {
		eyebrow: "Five Atlanta SEO Problems",
		title: "We Get Hired to Fix",
		items: [
			{
				icon: "/assets/icons/seo-monitor.svg",
				title: "Traffic Is Up, Leads Aren’t",
				body: "Usually the site ranks for informational searches while the pages that should sell sit on page three. We remap keywords to buying intent, strengthen your service and product pages with conversion rate optimization, and track calls and forms so you can see which searches produce customers.",
			},
			{
				icon: "/assets/icons/home.svg",
				title: "Strong in One Part of Town, Invisible in Another",
				body: "Google weighs distance in local results, so your map pack visibility changes from Midtown to Alpharetta to Marietta. We measure where you appear across the metro, then improve your Google Business Profile, location content, reviews and local links in the areas your buyers come from.",
			},
			{
				icon: "/assets/icons/dollar-graph.svg",
				title: "Google Ads Costs Keep Climbing",
				body: "Paid clicks stop the moment the budget does. We use your Ads search-term data to find the keywords that already convert, then build organic pages to win them. Once you rank, you can lower bids on those terms and cut your blended cost per lead.",
			},
			{
				icon: "/assets/icons/shield-check.svg",
				title: "A Core Update Took Your Traffic",
				body: "When rankings drop after a Google update, guessing makes it worse. We audit content quality, technical health and site trust against what the update rewarded, then fix the causes. Respirator Shop and Compassionate Certification Centers both recovered after an update and went on to grow organic sales with us.",
			},
			{
				icon: "/assets/icons/ai-search.svg",
				title: "AI Answers Recommend Your Competitors",
				body: "More buyers now ask ChatGPT, Gemini or Google’s AI Mode for a recommendation before they search. These tools tend to favor businesses that are described consistently across the web and answer questions clearly on their own site. We fix your business data, structure answer-ready content and earn mentions on the sources AI assistants cite.",
			},
		],
	},

	cta: {
		text: "Recognize one of these? We’ll show you what it’s costing you in lost leads, free.",
		ctaLabel: "Book a Free Strategy Call",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	infoBox: {
		eyebrow: "Atlanta SEO Services",
		title: "Built to Produce Leads and Sales",
		subtitle: "Every engagement starts with an audit and a plan ranked by revenue impact. These professional SEO services are what that plan draws on. You pay for the work that moves your numbers, not a fixed checklist.",
		items: [
			{
				title: "Local SEO & Google Business Profile",
				body: [
					"Map pack visibility for the areas you serve, from Downtown to the suburbs. We optimize your profile, build a review strategy, clean up citations and create location-aware content for storefronts and service-area businesses alike. ",
					{
						text: "Explore local SEO services",
						href: "/local-seo-services/",
					},
				],
			},
			{
				title: "Technical SEO & Site Audits",
				body: [
					"We find and fix what stops Google from crawling, rendering and trusting your site: indexing errors, duplicate URLs, slow mobile pages, broken schema and messy redirects. Every fix is ranked by the traffic and revenue it protects. ",
					{
						text: "Explore technical SEO",
						href: "/technical-seo-services/",
					},
				],
			},
			{
				title: "SEO Planning & Revenue Mapping",
				body: "We map every keyword to a page and a stage of the buying journey, then estimate what ranking for it is worth. You see which searches to chase first and why, before a single word is written.",
			},
			{
				title: "Content That Answers Buyers",
				body: "Service pages, guides and FAQs written by specialists who interview your team, so the content carries real expertise. Each piece answers a question your customers ask and gives them a reason to contact you.",
			},
			{
				title: "Authority Building & Digital PR",
				body: "Relevant links and mentions from industry publications, local organizations and partners. No link farms and no private blog networks. One mention from a source your buyers trust is worth more than a hundred cheap links.",
			},
			{
				title: "eCommerce SEO",
				body: [
					"Category, product and faceted-navigation SEO for Shopify, Magento and WooCommerce stores. We’re a Shopify Partner with Magento- and Woo-certified developers, so we fix platform issues ourselves instead of handing you a to-do list. ",
					{
						text: "Explore eCommerce SEO",
						href: "/ecommerce-seo-services/",
					},
				],
			},
			{
				title: "AI Search Optimization (AEO & GEO)",
				body: [
					"Visibility in Google AI Overviews, AI Mode, ChatGPT, Perplexity and Gemini. We structure your content for direct answers, keep your business details consistent across the web and track how often AI tools mention you. ",
					{
						text: "Explore AI SEO services",
						href: "/ai-seo-services/",
					},
				],
			},
			{
				title: "Conversion Tracking, CRO & SEO Reporting",
				body: [
					"GA4 key events, call tracking and CRM integration so every lead is credited to its source, plus conversion rate optimization on the pages that matter. Your monthly report shows organic leads, revenue and cost per lead first, rankings second. ",
					{
						text: "Explore conversion rate optimization",
						href: "/conversion-rate-optimization-services/",
					},
				],
			},
			{
				title: "Multi-Location & Franchise SEO",
				body: "One brand, several locations across the metro. Each location gets its own optimized Business Profile and landing page while brand signals stay consistent, so your Buckhead, Decatur and Kennesaw locations each win their own nearby searches.",
			},
		],
	},

	leftIconBoxSecondary: {
		eyebrow: "When Will You See Results?",
		title: "Your First 90 Days With Us",
		subtitle: [
			"SEO isn’t instant, but it shouldn’t be silent for six months either. Our engagements run a 6-month minimum because compounding work like content and authority needs that long to mature. The first 90 days are planned to produce early, measurable wins while that foundation goes in.",
			"Here’s what typically happens. Your exact timeline depends on your site’s starting point and your competition, and your Atlanta SEO consultant will give you an honest read after the audit.",
		],
		items: [
			{
				icon: "/assets/icons/checklist.svg",
				title: "Weeks 1–2: Audit, Tracking and Fast Fixes",
				body: "We confirm every call and form is tracked, clear indexing and technical blockers, and rewrite titles and descriptions on pages that already rank. Changes like these can show up in Search Console within days of Google recrawling the page.",
			},
			{
				icon: "/assets/icons/search-link.svg",
				title: "Weeks 3–6: Page-Two Keywords",
				body: "We go after keywords where you already sit in positions 8 to 20. They’re the fastest gains in SEO because Google already sees your page as relevant. Stronger content, internal links and on-page fixes push them onto page one.",
			},
			{
				icon: "/assets/icons/result.svg",
				title: "Month 2: Local and Money Pages",
				body: "Your Google Business Profile, service pages and location content are rebuilt around the searches that produce customers. This is usually when map pack gains and lead growth start to show.",
			},
			{
				icon: "/assets/icons/brand-tag.svg",
				title: "Month 3: Authority and AI Visibility",
				body: "Links, mentions and reviews build prominence. Answer-ready content and consistent business data make you easier for AI assistants to recommend.",
			},
			{
				icon: "/assets/icons/dollar-graph.svg",
				title: "Month 4 Onward: Compound and Reallocate",
				body: "With organic leads tracked, we show you which paid keywords you can scale back and where to invest next. This is where SEO starts lowering your overall cost per lead.",
			},
		],
	},

	imageText: {
		eyebrow: "Atlanta Case Study:",
		title: "How Atlanta Kilts Doubled Organic Revenue",
		image: "https://cms.icecubedigital.com/wp-content/uploads/2025/10/atlanta-kilts-cs.jpg",
		imageAlt: "Atlanta Kilts SEO case study: 107.58% organic revenue growth",
		paragraphs: [
			"Atlanta Kilts sells traditional Scottish kilts online on Magento 2. Their organic performance was slipping and nobody could say why. Our audit found the causes. Search Console and Analytics weren’t set up properly. The robots.txt file and an outdated XML sitemap were holding back crawling. Many pages had no meta tags or headings, canonical errors were creating duplicate content, and the mega menu didn’t work on mobile.",
			"We repaired tracking first, so every change could be measured. Then we fixed robots.txt, the sitemap and canonicalization, added meta tags, headings and schema for products and FAQs, rewrote product descriptions and FAQs, and rebuilt the mobile menu. The result: organic revenue up 107.58%, impressions up 44%, clicks up 14% and users up 11%. Most of the gain came from converting the right visitors, not from attracting more of them.",
		],
		ctaLabel: "Read the full Atlanta Kilts case study",
		ctaHref: "/case-studies/atlanta-kilts/",
		btnArrow: BTN_ARROW,
	},

	testimonials: {
		eyebrow: "What Our Clients",
		title: "Say About Working With Us",
		testimonialSlug: "christian-marcello",
	},

	checkList: {
		eyebrow: "How to Choose the Best",
		title: "SEO Company in Atlanta for You",
		subtitle: [
			"Whether you hire us or someone else, ask every Atlanta SEO company these questions before you sign. The answers separate partners from vendors.",
		],
		iconSize: "small",
		benefitsLeft: [
			"What will you report on each month? Look for leads, revenue and cost per lead, not only rankings and traffic.",
			"Who will actually do the work, and can I speak with them?",
			"How will you track calls and form leads back to search?",
			"What specifically should I expect in the first 90 days?",
		],
		benefitsRight: [
			"Do you guarantee rankings? The right answer is no: Google itself says no one can guarantee a #1 ranking.",
			"How do you build links, and can I see examples?",
			"How will you make us visible in AI Overviews and ChatGPT answers?",
			"Who owns the content, accounts and data if we part ways?",
		],
		textContent: "We’re happy to answer every one of these on your first call.",
		ctaLabel: "Ask Us These Questions",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	faq: {
		eyebrow: "Atlanta SEO",
		title: "FAQs",
		items: [
			{
				question: "How much do SEO services cost in Atlanta?",
				answer: "Most US businesses invest between $599 and $5,000 per month in managed SEO, and our SEO packages start at $599 per month. Where you land depends on how competitive your market is, your site’s current health and how many locations or products you need to cover. A home services company targeting a few suburbs needs a very different plan from an online store with 5,000 products. Affordable SEO isn’t the cheapest plan; it’s the one that pays back. We scope yours after a free audit.",
			},
			{
				question: "How long does SEO take to work in Atlanta?",
				answer: "Technical fixes and better titles can show up within days to a few weeks of Google recrawling your pages. Keywords already on page two often move within 4 to 8 weeks. Competitive terms like “Atlanta [service]” usually take 4 to 9 months, depending on the competition and your site’s authority. That’s why our engagements start with a 6-month minimum, and why we plan early wins into the first 90 days.",
			},
			{
				question: "Do I need an SEO company based in Atlanta?",
				answer: "No. Your business’s location matters to Google; your agency’s location doesn’t. What matters is that your SEO team understands how local search works across the metro, can earn mentions on the sources Atlanta customers and AI tools trust, and reports results you can verify. We work with US businesses remotely, and Atlanta Kilts is one example of the results.",
			},
			{
				question: "What’s the difference between local SEO and regular SEO?",
				answer: "Local SEO wins searches with local intent, like “roof repair Marietta” or “dentist near me”, which show the map pack and Google Business Profiles. Organic SEO wins the website results below the map, including searches with no location in them. Most Atlanta businesses need both: local SEO for nearby customers and organic SEO for buyers who research before they call.",
			},
			{
				question: "How do you measure SEO ROI?",
				answer: "We track organic leads and sales in GA4, your call tracking and your CRM, then compare the revenue they produce with what you spend on SEO. The basic formula is (revenue from organic search minus SEO cost) divided by SEO cost. We also report your cost per organic lead next to your paid cost per lead, so you can see where each marketing dollar works hardest.",
			},
			{
				question: "Can you guarantee first-page rankings?",
				answer: "No, and be wary of anyone who does. Google’s own guidance says no one can guarantee a #1 ranking. What we commit to is a clear plan, white-hat methods, transparent reporting and steady work on the factors that move rankings and leads.",
			},
			{
				question: "How can my business show up in AI Overviews and ChatGPT answers?",
				answer: "AI tools draw on pages that answer questions clearly and on sources that describe your business consistently. We make your key pages answer-ready, add structured data, align your business details across directories and profiles, and earn mentions on the publications and review sites these tools cite. Then we track how often you’re mentioned for your most valuable searches.",
			},
			{
				question: "Will SEO lower my Google Ads costs?",
				answer: "It can. Once you rank organically for keywords that already convert in your Ads account, you can test lower bids on those terms and move budget to keywords you can’t win organically yet. Most businesses keep both channels; the goal is a lower blended cost per lead, not zero ad spend.",
			},
			{
				question: "What’s included in the free Atlanta SEO audit?",
				answer: "It covers five things: your map pack and organic visibility across the metro, the keywords closest to page one, technical issues that block crawling or slow your pages, gaps in call and form tracking, and whether AI assistants mention your business. You’ll get a prioritized list of fixes, whether or not you hire us.",
			},
			{
				question: "How do I get started?",
				answer: "Send the form with your website URL. An SEO consultant will review your site, run the audit and walk you through it on a call. If we’re a good fit, you’ll get a plan with scope, timeline and pricing before you commit to anything.",
			},
		],
	},

	ourClients: ourClientsSection,

	getQuote: true,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default AtlantaSeo;
