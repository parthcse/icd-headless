const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('../index').ServiceData} */
const DenverSeoAgency = {
	slug: "denver-seo-agency",
	pageTitle: "Denver SEO Services | SEO Company Starting With a Free Audit",
	metaDescription: "Denver SEO services that start with a free website SEO audit, then fix what it finds, with in-house WordPress and Shopify developers. Plans from $599 a month.",

	banner: {
		heading: "Denver SEO Services That Start With an Honest Audit",
		paragraphs: [
			"Before you pay for SEO, you should know exactly what’s wrong with your site. Our Denver SEO services start with a free website audit that names the problems, the pages they affect and what fixing them could be worth. If you hire us, the same team does the fixing. Our SEO specialists work with in-house WordPress, Shopify, WooCommerce and Magento developers. Each month you get a report on leads, orders, revenue and ROI. Icecube Digital is based in Ahmedabad, India, and has a U.S. address in Sunnyvale, California.",
		],
		ctaLabel: "Get My Free SEO Audit",
		ctaHref: "popup",
		formTitle: "Ask for a Free Website SEO Audit",
		formSubtitle: "It’s yours to keep, whoever you hire.",
		formButtonLabel: "Send Me the Audit",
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
		postIds: [56551, 56585, 56582],
		caseStudyCtaLabel: "More Case Studies",
		caseStudyCtaHref: "/case-studies/",
		btnArrow: BTN_ARROW,
	},

	seoAuditForm: {
		eyebrow: "Get Your Free",
		title: "Denver SEO Audit",
		intro: "Your audit report covers:",
		bullets: [
			"Site health: crawl errors, slow pages, mobile problems and pages missing from Google’s index",
			"Near-miss keywords: searches where a small push could reach page one",
			"Thin and missing pages: the questions your customers ask that your site doesn’t answer",
			"Backlinks: the links you have, any risky ones, and the gap to your top competitors",
			"AI search: how AI tools describe your business, and whether they mention you at all",
		],
		buttonLabel: "Get My Free Audit",
		image: "/assets/photos/seo-form.png",
		imageAlt: "",
	},

	plainText: {
		eyebrow: "One Marketing Firm for Every",
		title: "82 Denver-Area Businesses",
		contentAlign: "center",
		paragraphs: [
			"Census Bureau counts show 91,522 business establishments in the Denver metro, and 1,117 of them are marketing consulting firms. That’s one firm for every 82 businesses, against about one for every 138 in the Chicago and Dallas metros. Business filings are climbing too: the metro’s 10 counties logged 82,186 new business applications in 2025, up 13.6% in a year.",
			"So finding marketing help in Denver isn’t the hard part. Telling the options apart is. Our audit names specific problems on specific pages, so you can judge our thinking before you spend anything. It’s useful whoever you end up hiring.",
			"Sources: U.S. Census Bureau. Figures checked December 2026.",
		],
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	achievements: achievementsSection,

	leftIconBox: {
		eyebrow: "Denver SEO Planned Around",
		title: "How Your Customers Buy",
		items: [
			{
				icon: "/assets/icons/shopping.svg",
				title: "Shops and eCommerce Brands",
				body: "Online sales depend on category pages that rank and product pages that answer questions before the shopper asks. We fix slow themes and broken filters, then track orders and revenue from organic search.",
			},
			{
				icon: "/assets/icons/healthcare.svg",
				title: "Cannabis, CBD and Wellness Retail",
				body: [
					"Google won’t give a cannabis seller a Business Profile without a qualified physical storefront, so delivery-only sellers depend on their own sites. Storefront dispensaries still compete hard in Maps and product searches. We’ve done SEO for a hemp and cannabis dispensary, and our ",
					{ text: "cannabis SEO services", href: "/cannabis-marketing-seo-service/" },
					" page explains how we work in the sector.",
				],
			},
			{
				icon: "/assets/icons/award-badge.svg",
				title: "Clinics and Professional Firms",
				body: "Professional and business services employ more people in metro Denver than any other sector. Clinics and professional firms face the same test: patients and clients check credentials before they call, so we build pages around real expertise, author bios and reviews. Then we count consultations booked.",
			},
			{
				icon: "/assets/icons/home.svg",
				title: "Contractors Across the Front Range",
				body: "Roofers, plumbers and remodelers who drive to jobs from Thornton to Castle Rock need a complete Google Business Profile with the right service areas. They also need project pages and steady reviews. We track the calls and quote requests this work brings in.",
			},
		],
	},

	cta: {
		text: "Run a store, dispensary, clinic or trade business? Ask for an audit written for your industry.",
		ctaLabel: "Request My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	topIconBox: {
		eyebrow: "Denver SEO Services,",
		title: "Each Tied to a Number",
		subtitle: "Every service below has a measure we report on, so you can see what each one is doing for you.",
		columns: 3,
		items: [
			{
				icon: "/assets/icons/pie-chart.svg",
				title: "Website SEO Audits",
				body: "A page-by-page review of crawling, speed, content, links and AI visibility, with each issue ranked by likely impact. Measured by: issues fixed and pages recovered.",
			},
			{
				icon: "/assets/icons/code-monitor.svg",
				title: "Technical SEO",
				body: [
					"Indexing, Core Web Vitals, redirects, structured data and JavaScript rendering, fixed by developers who work on your platform every day. Measured by: pages indexed and speed scores passed. ",
					{ text: "Explore technical SEO services", href: "/technical-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/wordpress.svg",
				title: "WordPress SEO",
				body: [
					"Plugin bloat, theme speed, duplicate archives and messy permalinks, handled by our WordPress developers inside your theme, not with another plugin. Measured by: load times and rankings for your key pages. ",
					{ text: "Explore WordPress SEO services", href: "/wordpress-seo-service/" },
				],
			},
			{
				icon: "/assets/icons/shopping.svg",
				title: "eCommerce SEO",
				body: [
					"Category structure, product content, filters and Merchant Center feeds for Shopify, WooCommerce and Magento stores. Measured by: organic orders and revenue. ",
					{ text: "Explore eCommerce SEO services", href: "/ecommerce-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/home.svg",
				title: "Local SEO",
				body: [
					"Google Business Profile, service areas, reviews, citations and location pages with real local substance. Measured by: leads from search and Maps. ",
					{ text: "Explore local SEO services", href: "/local-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/note-edit.svg",
				title: "Content and Digital PR",
				body: [
					"Guides and service pages written by people who know the subject, plus outreach that earns links from publications and partners. We don’t buy links or use link networks. Measured by: leads from content and links earned. ",
					{ text: "Explore off-page SEO services", href: "/off-page-seo-services/" },
				],
			},
		],
	},

	checkList: {
		eyebrow: "What Cheap SEO Leaves Out,",
		title: "and What Our Plans Include",
		subtitle: [
			"Cheap SEO usually saves money by skipping the parts that take skill: code fixes, original content and links someone had to earn. Some cheap packages also use tactics Google’s spam policies forbid. Every Icecube Digital plan, from $599 a month, includes the five things below.",
			"Plans run for a six-month minimum, because SEO rarely shows its full effect sooner. We’re a good fit for businesses that can share their sales or lead data with us. We’re a poor fit for anyone who wants results in weeks.",
		],
		iconSize: "small",
		benefitsLeft: [
			"Technical fixes, made by our in-house developers",
			"Pages written by people and checked for accuracy",
			"Outreach for links and mentions, with no paid links",
		],
		benefitsRight: [
			"Tracking that counts calls, forms and sales",
			"A monthly report, with your data in your own accounts",
		],
	},

	imageText: {
		eyebrow: "Case Study: A Hemp Dispensary’s",
		title: "Organic Sales Up 232%",
		image: "/assets/photos/hemp-apotheke-seo-results.png",
		imageAlt: "Hemp Apotheke SEO case study: organic sales up 232% and total users up 77%",
		paragraphs: [
			"Hemp Apotheke is a boutique hemp and cannabis dispensary in Santa Fe, New Mexico, selling CBD oils, tinctures, skin care and supplements. Our audit found problems that hurt both rankings and sales. URLs were messy, product pages lacked content and metadata was incomplete. Cart buttons failed, the search filter didn’t work, and the footer was unusable on phones.",
			"We rewrote titles, descriptions and headings, cleaned up the URLs and added content to product pages. Our developers fixed the cart, the quantity buttons, the search filter and the mobile layout. Organic sales rose 232%, total users 77%, organic clicks 55% and organic impressions 33%.",
		],
		ctaLabel: "Read the full Hemp Apotheke case study",
		ctaHref: "/case-studies/hemp-apotheke/",
		btnArrow: BTN_ARROW,
	},

	ctaSecondary: {
		text: "Find out what’s holding your site back. Your free audit arrives within 48 hours.",
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	testimonials: {
		eyebrow: "What a Client Says",
		title: "About Working With Us",
		testimonialSlug: "john-d",
	},

	faq: {
		eyebrow: "Denver SEO",
		title: "FAQs",
		items: [
			{
				question: "How much do Denver SEO services cost?",
				answer: "Prices vary more than most buyers expect. DesignRush’s Denver page quotes a $7,750 average monthly fee, credited to FirstPageSage, and a $125 average hourly rate among its top 50 Denver agencies. Our own plans begin at $599 a month, and the free audit sets the scope. Compare quotes by what they include: hours, pages, fixes and reporting.",
			},
			{
				question: "Are cheap Denver SEO services worth it?",
				answer: [
					"Rarely, if cheap means a fixed package with no audit. Only 10.7% of the Denver agencies DesignRush lists take projects under $1,000. Bargain packages often skip the skilled work, and some rely on bulk links or copied content that breaks Google’s spam policies. A small budget works better spent on a few fixes that matter. Before you buy, see our ",
					{ text: "guide to choosing an SEO agency", href: "/blog/how-to-choose-an-seo-agency-in-the-ai-search-era/" },
					".",
				],
			},
			{
				question: "What’s included in your free Denver SEO audit?",
				answer: "A review of your site’s technical health, your keyword positions, content gaps, backlinks and visibility in AI search tools. Each issue comes with the pages it affects and how much it’s likely to matter. It arrives within 48 hours. Read-only access to GA4 and Search Console helps, but isn’t required.",
			},
			{
				question: "Can a Denver dispensary use Google Business Profile?",
				answer: "Yes, if it has a qualified physical storefront. Google says businesses selling age-restricted products, such as alcohol or cannabis, “aren’t eligible for a Business Profile without a qualified physical storefront.” So a delivery-only cannabis seller can’t use one, and its own website and reviews on other sites matter more. Check state and local rules before publishing product claims.",
			},
			{
				question: "Can a WordPress SEO expert fix our Denver site without a rebuild?",
				answer: "Usually, yes. Most WordPress SEO problems come from slow themes, too many plugins, duplicate tag and archive pages, or weak internal linking. Our WordPress developers fix these inside your current theme where they can. If the theme can’t be saved, we’ll tell you that in the audit, with the cost of each option.",
			},
			{
				question: "Should we create a page for every Denver suburb we serve?",
				answer: "Only where you have something real to say about it. A page for Aurora or Lakewood earns its place if it shows jobs you’ve done there, your team, reviews from local customers or details specific to that area. Pages that only swap the city name count as doorway pages under Google’s spam policies, and they can drag down the rest of your site.",
			},
			{
				question: "How long before SEO pays for itself?",
				answer: "Rankings tend to move within three to six months. Leads and sales usually build from month six to month twelve. How soon it pays back depends on what a new customer is worth to you. A roofer who earns thousands per job breaks even sooner than a shop with small orders. Your monthly report tracks revenue against cost, so you can see where you stand.",
			},
			{
				question: "We’re on Mountain Time. How do we work with your team?",
				answer: "India is 12.5 hours ahead of Denver in winter and 11.5 in summer, so our working days don’t overlap. Your account manager books calls early in your morning, which is our evening. Every change goes into the fix log, so you can see progress without waiting for a call.",
			},
			{
				question: "Can a Denver SEO company guarantee a first-page ranking?",
				answer: "No, and be careful with any firm that does. Nobody controls Google’s results, and Google’s own guide to hiring an SEO warns that no one can guarantee a top ranking. What we can commit to is the work: the fixes, the pages and the reporting. We set targets for leads and revenue after the audit.",
			},
			{
				question: "How will we know if SEO is working?",
				answer: "By counting what matters to your business, not only rankings. We set up GA4 key events for calls, form fills and sales. The monthly report then shows leads, conversions and revenue alongside rankings and traffic. You keep all accounts in your name. If something isn’t working, the report says so, along with what we’ll change.",
			},
		],
	},

	ourClients: ourClientsSection,

	getQuote: true,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default DenverSeoAgency;
