const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('../index').ServiceData} */
const BostonSeoServices = {
	slug: "boston-seo-services",
	pageTitle: "Boston SEO Services | SEO Company & eCommerce SEO Experts",
	metaDescription: "Boston SEO services from experts who report leads and revenue, with in-house developers for WordPress, WooCommerce and Shopify. Get a free Boston SEO audit.",

	banner: {
		heading: "Boston SEO Services With Work You Can Verify",
		paragraphs: [
			"Before you sign with an SEO firm, you should be able to check its work. Icecube Digital links every task to the leads, orders or revenue it is meant to move. You get a written log of each fix, and you see the results in your own GA4 and Search Console. Our SEO experts work alongside in-house developers, so problems on WordPress, WooCommerce, Shopify and Magento sites get fixed instead of sitting in a report. The team works from Ahmedabad, India. Icecube’s U.S. address is in Sunnyvale, California.",
		],
		ctaLabel: "Get My Free SEO Audit",
		ctaHref: "popup",
		formTitle: "Request a Free Boston SEO Audit",
		formSubtitle: "No cost and no obligation to hire us.",
		formButtonLabel: "Send My Audit Request",
		btnArrow: BTN_ARROW,
	},

	milestone: milestoneSection,

	caseStudy: {
		eyebrow: "Our",
		title: "Case Studies",
		subtitle: [
			"Welcome to our Case Studies section. This is where we take you on a journey through real-world examples of how we transformed challenges into wins and goals into achievements.",
			"In these pages, you’ll discover the impact of our innovative solutions and the tangible results we’ve delivered for businesses across industries. From developing ground-breaking ecommerce websites, boosting brand visibility through SEO to achieving remarkable ROI with data-driven PPC campaigns, each case study is a testament to our unwavering commitment to driving growth.",
		],
		postIds: [56585, 56541, 56551],
		caseStudyCtaLabel: "More Case Studies",
		caseStudyCtaHref: "/case-studies/",
		btnArrow: BTN_ARROW,
	},

	seoAuditForm: {
		eyebrow: "Get Your Free",
		title: "Boston SEO Audit",
		intro: "Five things the audit tells you:",
		bullets: [
			"Technical health: the crawl, speed and indexing problems costing you traffic, ranked by impact",
			"Keyword positions: the searches you nearly win today, and what moving them up could be worth",
			"Content gaps: the questions Boston buyers ask that competitors answer and you don’t",
			"Authority: how your links and mentions compare with the sites ranking above you",
			"AI visibility: whether ChatGPT, Gemini and Google’s AI Overviews name you for your main buying questions",
		],
		buttonLabel: "Get My Free Audit",
		image: "/assets/photos/seo-form.png",
		imageAlt: "",
	},

	information: {
		eyebrow: "A Small City Inside a Big,",
		title: "Crowded Search Market",
		cards: [
			{
				blocks: [
					{
						type: "p",
						text: "Boston itself is compact: 48 square miles of land and 672,973 residents in 2025, according to the Census Bureau. The metro around it is far larger. It holds 5.03 million people across seven counties in Massachusetts and southern New Hampshire, and 133,807 business establishments. About seven in eight metro residents live outside the city limits, so most of your customers are probably searching from the suburbs.",
					},
					{
						type: "p",
						text: "The economy leans on expertise. Education and health services make up about 23% of the metro’s jobs, and professional and business services about 18%, according to the Bureau of Labor Statistics. Buyers in these fields compare providers carefully and look for credentials. Google holds pages about health and money to a higher standard. Business filings keep rising too: the seven counties logged 60,790 new business applications in 2025, up 5.4% from 2024.",
					},
					{
						type: "p",
						text: "What that means for your SEO in Boston:",
					},
					{
						type: "ul",
						items: [
							"Win the searches made close to a decision first: service, pricing and comparison pages. Broad traffic can come later.",
							"Show who stands behind your content. Named authors, real credentials and real cases help buyers and search engines trust a page.",
							"Plan local visibility neighborhood by neighborhood. A clinic in the Fenway and a contractor in Braintree face different maps.",
						],
					},
					{
						type: "p",
						text: "Our Boston SEO services start with data you already have. Search Console lists the pages already close to page one, and your analytics and CRM show which visits turn into customers. Each task then gets a priority based on the revenue it could bring in.",
					},
					{
						type: "p",
						text: "Sources: U.S. Census Bureau, Vintage 2025 population estimates, 2023 County Business Patterns, 2025 Gazetteer and Business Formation Statistics (2025); Bureau of Labor Statistics, Current Employment Statistics (November 2026, preliminary). Figures checked December 2026.",
					},
				],
			},
		],
		ctaLabel: "See Where My Site Can Win",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	achievements: achievementsSection,

	plainText: {
		eyebrow: "Do You Need a Boston SEO Expert",
		title: "Down the Street?",
		contentAlign: "center",
		paragraphs: [
			"Not for rankings. Google ranks local results by relevance, distance and how well-known a business is. All three depend on your business and where your customers search from, not where your agency sits. An office nearby matters only if you want to meet in person. Boston has plenty of choice there: the Census Bureau counted 828 marketing consulting firms with employees in the metro in 2023.",
			[
				"Icecube Digital takes a different route. Your account manager coordinates SEO specialists, writers and developers in Ahmedabad, India, which runs 9.5 hours ahead of Boston in summer and 10.5 hours in winter. Calls are set in the hours that overlap with your working day, and the work moves forward while your office is closed. If you want one specialist on your site full time, you can also hire a ",
				{ text: "dedicated SEO expert", href: "/hire-seo-experts/" },
				".",
			],
		],
		ctaLabel: "Get My Free SEO Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	leftIconBox: {
		eyebrow: "Boston SEO Services, Matched",
		title: "to How You Sell",
		subtitle: "You won’t need all seven. The audit shows which will pay back first.",
		items: [
			{
				icon: "/assets/icons/shopping.svg",
				title: "eCommerce SEO for Boston Stores",
				body: [
					"Our eCommerce SEO services for Boston stores start with category and product pages, because they earn most of a store’s organic revenue. We clean up filter URLs that waste crawl budget, handle out-of-stock and discontinued products without losing their rankings, and keep product data in Merchant Center accurate. We report organic revenue by category. ",
					{ text: "Explore eCommerce SEO services", href: "/ecommerce-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/wordpress.svg",
				title: "WordPress and WooCommerce SEO",
				body: [
					"Heavy page builders, overlapping plugins and thin tag archives hold many WordPress sites back. For Boston businesses on WordPress and WooCommerce, our in-house developers remove the excess and fix templates at the source. Then we build pages around what your buyers search for. ",
					{ text: "Explore WordPress SEO services", href: "/wordpress-seo-service/" },
				],
			},
			{
				icon: "/assets/icons/shopify.svg",
				title: "Shopify and Magento SEO",
				body: [
					"On Shopify, we deal with duplicate product paths, app bloat and thin collection pages. On Magento, we tame layered navigation, slow indexing and migrations that drop old URLs. Our developers make the changes, then we check them in Search Console. ",
					{ text: "Explore Shopify SEO services", href: "/shopify-seo-service/" },
				],
			},
			{
				icon: "/assets/icons/code-monitor.svg",
				title: "Technical SEO, Fixed in Code",
				body: [
					"Crawl paths, index coverage, page speed, rendering, redirect chains and schema. Each issue comes with a fix, a priority and an estimate. On the platforms we build on, our developers ship the fix. Elsewhere, we work with your team. ",
					{ text: "Explore technical SEO services", href: "/technical-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/note-edit.svg",
				title: "Content for Expert-Led Fields",
				body: [
					"Health, education, finance and law are topics where a wrong answer costs readers money or worse. We write with your experts, cite primary sources, name authors and credentials, and leave time in the schedule for your reviewers to approve each page. ",
					{ text: "Explore on-page SEO services", href: "/on-page-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/home.svg",
				title: "Local SEO Across the Metro",
				body: [
					"Google Business Profile work, review requests, consistent listings and service pages based on real jobs. We check your map rankings across the metro, from Cambridge to the South Shore, and track the calls and leads local search brings in. ",
					{ text: "Explore local SEO services", href: "/local-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/ai-search.svg",
				title: "AI Search Visibility",
				body: [
					"We improve your chances of being named when a buyer asks ChatGPT, Perplexity, Gemini or Google’s AI Mode which provider to choose. Every month we run your key buying prompts through these tools and note which businesses they name. Then we work on the gaps: unclear pages, mismatched business details and missing mentions on trusted sites. ",
					{ text: "Explore AI SEO services", href: "/ai-seo-services/" },
				],
			},
		],
	},

	topIconBox: {
		eyebrow: "What Happens After You Hire Us:",
		title: "Your First 90 Days and Beyond",
		columns: 3,
		contentAlign: "left",
		items: [
			{
				icon: "/assets/icons/pie-chart.svg",
				title: "Month 1: Audit and Baseline",
				body: "We audit the site, check your analytics and tracking, and research keywords and competitors. Urgent technical fixes start right away. You receive the audit report, a keyword map and a baseline of the leads and revenue organic search brings in today.",
			},
			{
				icon: "/assets/icons/rocket.svg",
				title: "Month 2: Fixes Go Live",
				body: "Our developers release the technical fixes, and we optimize your priority pages. Local clients get Google Business Profile work. You receive the optimized pages, a log of every fix and a content calendar to approve.",
			},
			{
				icon: "/assets/icons/result.svg",
				title: "Month 3: First Full Report",
				body: "New content goes live, link and mention outreach begins, and we run the first AI visibility checks. You receive the first full monthly report and a plan for the next quarter.",
			},
			{
				icon: "/assets/icons/timer.svg",
				title: "Every Month After That",
				body: "A report on what we did and what it produced: rankings, traffic, leads, conversions, revenue, ROI and AI visibility. Then a call with your account manager to agree on next month’s priorities.",
			},
			{
				icon: "/assets/icons/shield-check.svg",
				title: "Terms You Can Read in One Minute",
				body: "Plans start at $599 a month, with the scope set after your free audit. A six-month minimum term. White-hat methods only: we never buy links or use link networks. No promise of No. 1 rankings, because no one can honestly make one.",
			},
		],
	},

	imageText: {
		eyebrow: "Case Study: Recovering After",
		title: "a Google Core Update",
		image: "/assets/photos/ccc-seo-results.png",
		imageAlt: "CCC SEO results after a Google core update: organic transactions up 227%",
		paragraphs: [
			"Compassionate Certification Centers (CCC), a medical marijuana provider, lost search visibility after Google’s June 2019 core update. Earlier SEO firms had built large numbers of low-quality backlinks. Our audit also found heavy duplicate content, many broken links and pages that took more than 15 seconds to load.",
			"We removed the toxic links, redirected the duplicate pages, fixed the broken links and sped up the WordPress site. Our writers added a page for each qualifying condition. Organic eCommerce transactions rose 227%, organic clicks 210% and impressions 695%. There was no single trick. The site recovered by removing what the earlier work had left behind and adding pages patients needed.",
		],
		ctaLabel: "Read the full CCC case study",
		ctaHref: "/case-studies/compassionate-certification-centers/",
		btnArrow: BTN_ARROW,
	},

	testimonials: {
		eyebrow: "A Client on the",
		title: "East Coast Says",
		testimonialSlug: "paul-wehrle",
	},

	faq: {
		eyebrow: "Boston SEO",
		title: "FAQs",
		items: [
			{
				question: "What do SEO services cost for a Boston business?",
				answer: "Icecube Digital’s SEO plans begin at $599 a month and are scoped to your site. Boston agency prices vary too widely for a fair average, so compare scope, not headline prices. Cost depends on the competition for your searches, the state of your site’s code and the number of pages your offer needs. Ask every agency what the fee includes and what is billed on top, such as content, links or software. We quote after the free audit, so the scope is written down before you commit.",
			},
			{
				question: "Boston SEO expert, consultant or full-service firm: which should I hire?",
				answer: [
					"Hire a consultant if you already have writers and developers and need direction: an audit, a plan or a second opinion on your current agency. Hire an SEO firm or company when you need the work done as well, from code fixes and content to links and reporting. A dedicated SEO expert sits between the two. Before you choose, ask who will do each task, who is allowed to change your site’s code and what the monthly report shows. At Icecube Digital, one account manager coordinates specialists, writers and in-house developers. For a longer checklist, read ",
					{ text: "how to choose an SEO agency", href: "/blog/how-to-choose-an-seo-agency-in-the-ai-search-era/" },
					".",
				],
			},
			{
				question: "Do I need a Boston SEO company with a local office?",
				answer: "Only if meeting in person matters to you. Rankings depend on your business, your website and your reputation, not your agency’s address. Our people are in Ahmedabad, India, and the company keeps a U.S. address in Sunnyvale, California. Your account manager sets calls in the hours our working days share. You can check the work at any time through the fix log, the reports and your own GA4 and Search Console.",
			},
			{
				question: "How long does SEO take to bring in leads for a Boston business?",
				answer: "Expect ranking gains after three to six months and steady lead growth after six to twelve. Some changes pay off sooner. Fixing broken tracking shows your real leads from the day it goes live, and pages already near page one tend to move first. New pages for competitive searches, such as “physical therapy Back Bay”, take longer. You see progress in writing from month one: an audit and baseline, then a fix log, then the first full report in month three.",
			},
			{
				question: "Our traffic fell after a Google core update. Can SEO bring it back?",
				answer: "Often, but not with a quick fix. Google ran four core updates in 2026. It says they “don’t target specific sites or individual web pages.” Start by ruling out other causes, such as a redesign, lost redirects or broken tracking, and compare your dates with Google’s Search Status Dashboard. If the drop is large and lasting, Google advises judging your site as a whole against its self-assessment questions. Improve the pages that lost the most, and delete content only as a last resort. Recovery can take months, sometimes until the next core update.",
			},
			{
				question: "How do you handle SEO for healthcare, finance and other regulated firms?",
				answer: "With extra care. Google’s quality rater guidelines treat topics that can affect health, money or safety as “Your Money or Your Life” topics, and hold them to a higher standard. So we write with your subject experts, cite primary sources, show each author’s credentials and build in time for your clinical, legal or compliance reviewers to sign off. We also avoid claims your regulators wouldn’t accept.",
			},
			{
				question: "Do you offer eCommerce SEO services for Boston stores on Shopify, WooCommerce and Magento?",
				answer: "Yes. Online stores have been our core work for over 14 years. The developers who build Shopify, Magento, WooCommerce and WordPress sites for our clients sit on the same team as our SEO specialists. Common fixes include filter URLs that create thousands of thin pages and rankings lost when products go out of stock. We also handle migrations that drop old URLs and product data that doesn’t match Merchant Center. We measure success in organic orders and revenue by category.",
			},
			{
				question: "How can we show up in Google Maps across Boston and the suburbs?",
				answer: "Fill in every field of your Google Business Profile, make asking for reviews part of each job, and give each service its own helpful page. Then plan for distance. Boston alone has 24 neighborhoods, and one profile rarely ranks the same in the North End as in Dorchester, let alone Braintree. Do you visit customers rather than host them? Then Google asks you to remove your address from your profile. The area you list shouldn’t stretch beyond about two hours’ drive from where you’re based. Google also states that local rankings can’t be bought. We track where you appear across the metro and which areas send you leads.",
			},
			{
				question: "Can you get our business recommended by ChatGPT and Google’s AI Overviews?",
				answer: "No one can promise it, but you can improve your chances. Google says many “AEO” and “GEO” hacks “aren’t effective or supported by how Google Search actually works,” and that its own AI search needs no special markup. What helps is the same work that wins buyers. Put a clear answer near the top of each page, keep your business details consistent everywhere, and earn genuine mentions in reviews and publications. Each month we put your main buying questions to these tools and show you which answers mention you.",
			},
			{
				question: "What do we keep if we stop working with you?",
				answer: "Your data and your site. GA4, Search Console and Google Business Profile stay in your own accounts, and we work through shared access, so your history never leaves with us. The pages we improve and the code fixes we release stay on your site. Engagements have a six-month minimum. After that, your agreement sets the notice period, and you see it before signing.",
			},
		],
	},

	ourClients: ourClientsSection,

	getQuote: true,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default BostonSeoServices;
