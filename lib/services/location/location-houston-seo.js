const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('../index').ServiceData} */
const HoustonSeo = {
	slug: "houston-seo-company",
	pageTitle: "Houston SEO Services | SEO Company, Plans From $599/Month",
	metaDescription: "Houston SEO services for local service firms and online stores: consulting, technical fixes and content, from $599 a month. Get a free Houston SEO audit.",

	banner: {
		heading: "Houston SEO Services for Local Leads and Online Sales",
		paragraphs: [
			"Metro Houston grew by 126,720 people in 2025, more than any other U.S. metro. More people means more competitors chasing the same searches, from Katy to Kingwood. Icecube Digital plans SEO for service firms that need calls and for online stores that need orders. You can hire us for consulting, for the full job, or for one project. Our in-house developers fix the code, and our starting price is public: plans begin at $599 a month. The team works from Ahmedabad, India. Our U.S. address is in Sunnyvale, California.",
		],
		ctaLabel: "Get My Free SEO Audit",
		ctaHref: "popup",
		formTitle: "Book Your Free Houston SEO Audit",
		formSubtitle: "No charge and no commitment.",
		formButtonLabel: "Request a Free Audit",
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
		postIds: [56541, 56585, 56582],
		caseStudyCtaLabel: "More Case Studies",
		caseStudyCtaHref: "/case-studies/",
		btnArrow: BTN_ARROW,
	},

	seoAuditForm: {
		eyebrow: "Get Your Free",
		title: "Houston SEO Audit",
		intro: "The audit shows you:",
		bullets: [
			"Technical problems that slow down or hide your pages, and how hard each is to fix",
			"Keywords where you rank 11th to 20th, ready to move onto page one",
			"Pages your competitors have that you don’t",
			"Your backlink profile, including links that could do harm",
			"How often AI Overviews and AI chat answers mention you",
		],
		buttonLabel: "Get My Free Audit",
		image: "/assets/photos/seo-form.png",
		imageAlt: "",
	},

	plainText: {
		eyebrow: "Houston Is Huge.",
		title: "Your SEO Plan Should Be Specific",
		contentAlign: "center",
		paragraphs: [
			"Houston covers 640.8 square miles and 88 super neighborhoods, and the metro spans 10 counties and holds 7.9 million people. Harris County added 48,695 residents in 2025, more than any other U.S. county. Fulshear, west of the city, grew 21.0%, the second-fastest rate of any U.S. city with 20,000 or more people.",
			"The metro already has 162,055 business establishments, and 149,902 new business applications were filed in 2025. With that much ground and that many businesses, one Google Business Profile won’t rank evenly from Cypress to Clear Lake. Any SEO company you consider should start by mapping where your customers are and what they search for. We do, and then we put the effort where the returns are.",
			"Sources: U.S. Census Bureau; City of Houston. Figures checked December 2026.",
		],
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	achievements: achievementsSection,

	leftIconBox: {
		eyebrow: "SEO Consulting, a Full Team",
		title: "or Something in Between",
		subtitle: "Pick the level of help that matches your budget and your in-house skills.",
		items: [
			{
				icon: "/assets/icons/seo-monitor.svg",
				title: "Full-Service SEO",
				body: "We handle the whole program: technical fixes, content, local SEO, links and reporting. Best for firms with no marketing team, or one that’s already stretched.",
			},
			{
				icon: "/assets/icons/user-team.svg",
				title: "Houston SEO Consulting for In-House Teams",
				body: [
					"Your marketer or developer does the work, and a dedicated SEO expert sets priorities, reviews changes and checks results. It usually costs less than full service and builds your team’s skills along the way. ",
					{ text: "Explore hiring an SEO expert", href: "/hire-seo-experts/" },
				],
			},
			{
				icon: "/assets/icons/suitcase.svg",
				title: "One-Off SEO Projects",
				body: "A site migration, a traffic drop to investigate or a backlink clean-up. We scope the project, agree on a fixed price and hand over a written record of what we changed.",
			},
			{
				icon: "/assets/icons/brand-tag.svg",
				title: "White-Label SEO for Agencies",
				body: [
					"Houston web and marketing agencies can offer SEO under their own brand, with our team doing the work in the background and reports carrying their logo. ",
					{ text: "Explore white-label SEO services", href: "/white-label-seo-services/" },
				],
			},
		],
	},

	cta: {
		text: "Tell us your budget and goals. We’ll tell you plainly which option fits.",
		ctaLabel: "Book a Free Consultation",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	topIconBox: {
		eyebrow: "Affordable Houston SEO Services,",
		title: "Scoped and Priced in Writing",
		subtitle: "Every plan begins with the free audit, so you pay for the work your site needs, not a bundle of extras.",
		columns: 3,
		items: [
			{
				icon: "/assets/icons/shopping.svg",
				title: "Houston eCommerce SEO",
				body: [
					"Category pages built around what shoppers search, product pages with unique copy and complete structured data, and a clean Merchant Center feed. Reported in organic orders and revenue. ",
					{ text: "Explore eCommerce SEO services", href: "/ecommerce-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/woocommerce.svg",
				title: "WooCommerce SEO",
				body: [
					"WooCommerce runs on WordPress, so plugins, themes and hosting all affect speed and indexing. Our WooCommerce developers fix the store itself, from product URLs to checkout speed. ",
					{ text: "Explore WooCommerce SEO services", href: "/woocommerce-seo-service/" },
				],
			},
			{
				icon: "/assets/icons/home.svg",
				title: "Local SEO for Service Firms",
				body: [
					"Google Business Profile setup and upkeep, service areas, a steady review-request process and service pages for the parts of the metro you cover. Reported as calls and leads. ",
					{ text: "Explore local SEO services", href: "/local-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/code-monitor.svg",
				title: "Technical SEO",
				body: [
					"Crawl errors, indexing gaps, slow templates, redirect chains and broken schema, found in the audit and fixed by our developers. We recheck each fix after release. ",
					{ text: "Explore technical SEO services", href: "/technical-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/note-edit.svg",
				title: "Content and On-Page SEO",
				body: [
					"Service pages, guides and FAQs that answer what your buyers ask, written with your experts and checked for accuracy. Titles, headings and internal links are tuned as we go. ",
					{ text: "Explore on-page SEO services", href: "/on-page-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/search-link.svg",
				title: "Link Building and Digital PR",
				body: [
					"Outreach to trade press, local news sites, suppliers and associations, plus accurate business listings where your customers look. We don’t buy links or use link networks. ",
					{ text: "Explore off-page SEO services", href: "/off-page-seo-services/" },
				],
			},
		],
	},

	checkList: {
		eyebrow: "Six Commitments",
		title: "We Put in Writing",
		subtitle: [
			"Affordable SEO shouldn’t mean guessing what you paid for. Before you sign, the scope and price are written down. The six commitments below are part of every monthly plan.",
			"We work best with Houston service firms, online stores and B2B suppliers that track their leads or sales. If you’d rather keep your website exactly as it is, we’re not the right team: most of our results come from fixing it.",
		],
		iconSize: "small",
		benefitsLeft: [
			"Plans from $599 a month, with your price set after a free audit",
			"A six-month minimum term, stated before you sign",
			"A log of every change we make to your site",
		],
		benefitsRight: [
			"Monthly reporting on leads, revenue and return on spend",
			"White-hat methods only: we don’t buy links or use link networks",
			"GA4 and Search Console kept in your own accounts",
		],
	},

	imageText: {
		eyebrow: "Case Study: A Painting Contractor’s",
		title: "Qualified Leads Up 83%",
		image: "/assets/photos/flex-painters-seo-results.png",
		imageAlt: "Flex Painters SEO case study: qualified leads up 83% and organic traffic up 118%",
		paragraphs: [
			"Flex Painters paints homes and businesses across San Diego and Orange counties. Like many Houston contractors, it competed with established local firms for house painting and commercial painting searches. Its service pages lacked local keyword targeting, and many of the areas it served had no dedicated content.",
			"We optimized the service pages, built dedicated location pages for its main service areas and fixed indexing, speed and structured data. We also strengthened its Google Business Profile and quote forms, and built local links. Organic traffic rose 118%, qualified leads 83% and local keyword rankings 77%.",
		],
		ctaLabel: "Read the full Flex Painters case study",
		ctaHref: "/case-studies/flex-painters/",
		btnArrow: BTN_ARROW,
	},

	ctaSecondary: {
		text: "Want more calls from the parts of Houston you serve? Start with a free audit of your site and profile.",
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	testimonials: {
		eyebrow: "A WooCommerce and",
		title: "SEO Client Says",
		testimonialSlug: "christian-marcello",
	},

	faq: {
		eyebrow: "Houston SEO",
		title: "FAQs",
		items: [
			{
				question: "What is the cost of SEO services in Houston?",
				answer: "Our plans start at $599 a month. Three things set the price: how much of the metro you need to win, how hard your competitors work at SEO, and how much your site needs fixing. A single-location contractor usually needs less than a store with 5,000 products. You get a written quote after the free audit.",
			},
			{
				question: "What does an affordable SEO plan actually include?",
				answer: "At the entry level, expect the basics done properly: tracking set up, the worst technical problems fixed and a small number of pages improved each month. Larger budgets add more content, more outreach and more developer time. Ask any provider to list what a month’s fee buys, in hours or tasks. If they can’t, you can’t judge the price.",
			},
			{
				question: "Can we rank in parts of Houston where we don’t have an office?",
				answer: "Yes, but distance matters. Google says local results depend mainly on relevance, distance and prominence, so your profile ranks best near your address. If you serve customers at their location, set service areas in your Business Profile and hide your address. For areas farther away, helpful service pages and reviews from customers there can still win organic results.",
			},
			{
				question: "How long does eCommerce SEO take for a Houston online store?",
				answer: "Technical fixes can show results within weeks once Google recrawls the affected pages. Category rankings usually take three to six months, and steady sales growth six to twelve. Stores with thousands of products take longer to recrawl, so we fix the templates that affect the most pages first. We report organic orders and revenue each month.",
			},
			{
				question: "Do you work with WooCommerce, Shopify and Magento stores?",
				answer: "Yes. Our in-house developers build and maintain stores on all three, and they work alongside our SEO specialists every day. That matters, because many store SEO problems live in the code: duplicate product URLs, filters that create thin pages, slow themes and missing structured data. We fix those in your store instead of only reporting them.",
			},
			{
				question: "Do you work with energy, industrial and manufacturing companies?",
				answer: [
					"Yes. Houston’s metro economy includes 242,000 manufacturing jobs and 73,200 in mining and logging, the federal category that covers oil and gas extraction. Industrial buyers search for specifications, certifications and capabilities, and they often need several people to approve a purchase. Our ",
					{ text: "manufacturing SEO services", href: "/manufacturing-seo-company/" },
					" build pages for each of those readers. We’re happy to sign an NDA before we see your data.",
				],
			},
			{
				question: "How often will we hear from you?",
				answer: "You get a monthly report and a call with your account manager to review it and agree on next month’s work. Between calls, the fix log shows each change as it goes live. Houston is 10.5 hours behind India in summer and 11.5 in winter, so we schedule calls early in your day.",
			},
			{
				question: "Is SEO still worth it if we already run Google Ads?",
				answer: "Usually, yes, because the two do different jobs. Ads buy visibility today and stop when the budget does. SEO builds visibility that keeps working, at a lower cost per lead over time. Your ad data also shows which searches convert, which helps us choose SEO targets. If you’d like one team for both, we also manage PPC campaigns.",
			},
			{
				question: "Is it risky to switch SEO agencies partway through a contract?",
				answer: "Not if you keep control of your accounts. Make sure GA4, Search Console, Google Business Profile and your domain are in your name before you switch. Ask your current agency for a list of the changes and links they made. We start with an audit, so we can see what’s working before we change anything.",
			},
			{
				question: "How do we get started?",
				answer: "Request the free audit using the form on this page. Within 48 hours you get the report, then a call to walk through it. If you want to go ahead, we send a written proposal with the scope, price and term. Month one starts with the full audit and baseline, and urgent fixes begin right away.",
			},
		],
	},

	ourClients: ourClientsSection,

	getQuote: true,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default HoustonSeo;
