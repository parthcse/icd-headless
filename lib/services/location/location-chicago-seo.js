const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('../index').ServiceData} */
const ChicagoSeoCompany = {
	slug: "chicago-seo-company",
	pageTitle: "Chicago SEO Services | SEO Company for eCommerce & B2B Sales",
	metaDescription: "Chicago SEO services for online stores, distributors and B2B brands, with in-house Magento and Shopify developers. Get a free Chicago SEO audit in 48 hours.",

	banner: {
		heading: "Chicago SEO Services for eCommerce and B2B",
		paragraphs: [
			"Trade, transportation and utilities employ 964,300 people in metro Chicago, more than any other sector. Whatever you sell, Icecube Digital plans SEO around how you sell it. That might mean large catalogs, B2B buyers who research before they call, or category pages shoppers can’t yet find. Our SEO specialists and in-house Magento, Shopify and WooCommerce developers work as one team. Each month we report the orders, quote requests and revenue organic search brings in. We’re headquartered in Ahmedabad, India, with a U.S. address in Sunnyvale, California.",
		],
		ctaLabel: "Get My Free SEO Audit",
		ctaHref: "popup",
		formTitle: "Ask for Your Free Chicago SEO Audit",
		formSubtitle: "Free. No sales pressure, and no obligation.",
		formButtonLabel: "Request My Audit",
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
		postIds: [56523, 56582, 56565],
		caseStudyCtaLabel: "More Case Studies",
		caseStudyCtaHref: "/case-studies/",
		btnArrow: BTN_ARROW,
	},

	seoAuditForm: {
		eyebrow: "Get Your Free",
		title: "Chicago SEO Audit",
		intro: "What we check, and what you get back:",
		bullets: [
			"Technical health: how well search engines can crawl your catalog, including filter and faceted URLs",
			"Keyword positions: the product and category searches you almost win, and what they could be worth",
			"Content gaps: the specification, comparison and “where to buy” questions your buyers ask that your pages don’t answer",
			"Authority: your links and mentions next to those of the brands and distributors ranking above you",
			"AI visibility: whether AI assistants suggest your business when buyers ask for a supplier",
		],
		buttonLabel: "Get My Free Audit",
		image: "/assets/photos/seo-form.png",
		imageAlt: "",
	},

	plainText: {
		eyebrow: "In a Crowded Chicago Market,",
		title: "Start Where SEO Pays",
		contentAlign: "center",
		paragraphs: [
			"The Chicago metro holds 9.43 million people and 248,519 business establishments across 13 counties in Illinois and Indiana. Census data also shows 157,912 applications to start a business in those 13 counties during 2025, 9.3% more than in 2024.",
			"Size brings more buyers and more competitors. The city alone covers 228 square miles and 77 community areas, and the suburbs run from Lake County to Joliet and into Indiana. And for catalog businesses, the competition often isn’t local at all: national distributors and big retailers fill many of the same results. So our Chicago SEO services start with your own numbers. We look for pages close to page one, products with the best margins and searches that turn into quote requests.",
			"Sources: U.S. Census Bureau; City of Chicago. Figures checked December 2026.",
		],
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	achievements: achievementsSection,

	leftIconBox: {
		eyebrow: "Four Kinds of Chicago Business,",
		title: "Four Different SEO Priorities",
		subtitle: "What you sell, and who buys it, decides what SEO should do for you.",
		items: [
			{
				icon: "/assets/icons/inventory.svg",
				title: "Distributors: Catalogs That Get Found",
				body: "Buyers often search by part number, size or material. We make sure those details appear as crawlable text, not only in PDFs or behind a login. Category pages get filters that help shoppers without creating thousands of near-identical URLs. We measure quote requests and new trade accounts.",
			},
			{
				icon: "/assets/icons/gear.svg",
				title: "Manufacturers: Capability Pages That Win RFQs",
				body: "Engineers and buyers want to know what you can make, in which materials, to what tolerances and for which industries. We turn that knowledge into capability pages that answer their questions, and we track requests for quotes by page.",
			},
			{
				icon: "/assets/icons/shopping.svg",
				title: "Online Stores: Revenue by Category",
				body: "We find the categories where better rankings would add the most revenue and fix those first: product data, internal links, out-of-stock handling and page speed. Success means organic orders and revenue, reported by category each month.",
			},
			{
				icon: "/assets/icons/companies.svg",
				title: "Multi-Location Firms: Leads by Office",
				body: [
					"Law firms, clinics and home-service companies with offices across Cook, DuPage and Lake counties need a Google Business Profile for each location. Each also needs a location page with real local detail, not a copy with the city name swapped. Our ",
					{ text: "local SEO services", href: "/local-seo-services/" },
					" report leads and consultations by office.",
				],
			},
		],
	},

	cta: {
		text: "Selling to businesses, to consumers, or both? Let’s map the searches that matter to you.",
		ctaLabel: "Book a Free Strategy Call",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	topIconBox: {
		eyebrow: "Our Chicago SEO Services,",
		title: "From Audit to Revenue",
		subtitle: "Six services, delivered by one team of strategists, writers and developers. Your audit shows which to start with.",
		columns: 3,
		items: [
			{
				icon: "/assets/icons/shopping.svg",
				title: "Chicago eCommerce SEO",
				body: [
					"SEO built around the category and product pages that make your sales: structured product data, clean faceted navigation, reviews and a healthy Merchant Center feed. We report organic orders and revenue, not only sessions. ",
					{ text: "Explore eCommerce SEO services", href: "/ecommerce-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/magento.svg",
				title: "Magento and Shopify SEO",
				body: [
					"Layered navigation, slow indexers, duplicate product paths and app bloat. Our developers build on Magento and Shopify every day, so they fix these problems in the code instead of working around them. ",
					{ text: "Explore Magento SEO services", href: "/magento-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/code-monitor.svg",
				title: "Technical SEO",
				body: [
					"A crawl of every template, with fixes ranked by impact: indexing, site speed, JavaScript rendering, redirects after migrations and structured data. We then confirm each fix in Search Console. ",
					{ text: "Explore technical SEO services", href: "/technical-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/note-edit.svg",
				title: "B2B Content and On-Page SEO",
				body: [
					"Spec pages, buying guides, comparisons and answers to the questions your sales team hears every week. People on our content team write or edit each page and check every fact. AI tools help only with research and outlines. ",
					{ text: "Explore on-page SEO services", href: "/on-page-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/search-link.svg",
				title: "Digital PR and Links",
				body: [
					"We earn mentions from trade publications, industry associations, suppliers and partners by offering research, product data and expert comment they want to publish. We don’t buy links or use link networks. ",
					{ text: "Explore off-page SEO services", href: "/off-page-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/ai-search.svg",
				title: "AI Search Visibility",
				body: [
					"AI assistants now suggest suppliers and products by name. We test the questions your buyers ask, see which brands come up, and improve what we can influence: product data, clear category pages and mentions in trade sources. ",
					{ text: "Explore AI SEO services", href: "/ai-seo-services/" },
				],
			},
		],
	},

	checkList: {
		eyebrow: "Five Questions to Ask Any",
		title: "Chicago SEO Company",
		subtitle: [
			"With so many firms selling SEO services in Chicago, the pitches start to sound alike. These five questions separate them quickly. Our own answers are below, and you should expect clear answers from anyone you talk to.",
			"We’re a strong fit for online stores, distributors, manufacturers and B2B firms that know what a lead or order is worth. We’re the wrong fit if you need someone in your office every week or a promise of No. 1 rankings.",
		],
		iconSize: "small",
		benefitsLeft: [
			[{ bold: "Who changes the code?" }, " Our in-house developers, on Magento, Shopify, WooCommerce and WordPress"],
			[{ bold: "What does the report show?" }, " Leads, conversions, revenue and ROI, every month"],
			[{ bold: "What does it cost?" }, " Plans from $599 a month, scoped after a free audit"],
		],
		benefitsRight: [
			[{ bold: "What are the terms?" }, " A six-month minimum, white-hat only, no ranking guarantees"],
			[{ bold: "Who owns the data?" }, " You do: GA4 and Search Console stay in your accounts"],
		],
	},

	imageText: {
		eyebrow: "Case Study: A Food Wholesaler’s",
		title: "Sales Up 138%",
		image: "/assets/photos/lc-supplies-seo-results.png",
		imageAlt: "LC Supplies SEO case study: overall sales up 138% and organic clicks up 542%",
		paragraphs: [
			"London Catering Supplies sells food, drinks, disposables and cleaning products to restaurants, cafés, hotels and caterers. Its customers are both trade and retail, a mix many Chicago distributors will recognize. The new Magento 2 site launched with no SEO groundwork: no HTTPS, no blog, no backlinks, thin page content and no conversion tracking.",
			"Our Magento developers fixed the technical issues in the first month. We set up eCommerce, phone and email conversion tracking, wrote content for trade and retail buyers, and built links around commercial keywords. Overall sales rose 138%, organic clicks 542% and new organic users 300%. The site also began ranking for profitable terms such as “disposable food containers.”",
		],
		ctaLabel: "Read the full LC Supplies case study",
		ctaHref: "/case-studies/lc-supplies/",
		btnArrow: BTN_ARROW,
	},

	ctaSecondary: {
		text: "Tell us your best-selling categories. We’ll show where organic search could sell more of them.",
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	testimonials: {
		eyebrow: "From a Long-Term",
		title: "eCommerce Client",
		testimonialSlug: "sean-scott",
	},

	faq: {
		eyebrow: "Chicago SEO",
		title: "FAQs",
		items: [
			{
				question: "How much do Chicago SEO services cost?",
				answer: "Our plans start at $599 a month. DesignRush’s Chicago SEO page says monthly retainers for Chicago SEO services typically run from $1,000 to $6,000 or more. For a catalog business, price depends mostly on how many templates and products need work, how much content your buyers expect and how strong the competing sites are. Get every quote with its scope in writing, including what costs extra.",
			},
			{
				question: "How do I choose the best SEO company in Chicago for my business?",
				answer: "Look for proof you can check, not adjectives. Ask for case studies that name the client and link to the full write-up, and read reviews on independent sites. Find out who will do the work, who can change your code and what the monthly report shows. Be wary of anyone who promises top rankings. Google’s own guide says, “No one can guarantee a #1 ranking on Google.”",
			},
			{
				question: "Is it risky to hire an SEO team based outside the U.S.?",
				answer: "It can be if no one is accountable. The common worries are slow replies, time-zone gaps and work you can’t see. Here is how we handle them. You get one account manager who answers for the whole team. Ahmedabad runs 11.5 hours ahead of Chicago in winter and 10.5 in summer, so we book calls in the hours we share. Every change goes into a written fix log, and your data stays in your own accounts.",
			},
			{
				question: "How long does SEO take to work for a Chicago company?",
				answer: "Ranking gains usually appear after three to six months, and steady growth in leads or sales after six to twelve. Large catalogs need some patience at the start, because search engines take time to recrawl thousands of pages after a fix. Pages already ranking on page two tend to move first. We start with the template fixes that touch the most URLs, so early gains spread across the catalog.",
			},
			{
				question: "Why are our impressions going up while clicks go down?",
				answer: "Often because more searches now show an AI Overview or other answer at the top of the page, so fewer people need to click. Search Console includes traffic from AI Overviews and AI Mode in its reports, so the effect shows up in your data. The fix is not to chase clicks you can’t win. Earn a place in those answers, and make the clicks you do get count by improving the pages that turn visits into orders.",
			},
			{
				question: "Can you handle SEO for a distributor with thousands of products?",
				answer: "Yes, that’s our core work. Large catalogs usually suffer from the same few problems: duplicate URLs from filters and sorting, thin product pages copied from manufacturer feeds, and important details locked in PDFs. We fix the templates once, so every product benefits. Then we improve your best-selling products and categories one by one, starting with those already close to page one.",
			},
			{
				question: "We have an in-house marketer. Can we hire an SEO expert to work alongside them?",
				answer: [
					"Yes. Some Chicago companies already have a marketer or developer and need specialist help rather than a full agency. In that case you can hire a ",
					{ text: "dedicated SEO expert", href: "/hire-seo-experts/" },
					" who works as part of your team. Your expert can run audits, plan keywords, write content briefs and report on progress each month, while your own people keep the work they do best.",
				],
			},
			{
				question: "We had a bad experience with another SEO agency. What will be different?",
				answer: "You’ll see everything. Before we start, you get a written plan. Once work begins, you get a log of every change and a monthly report that ties the work to leads and revenue. We don’t buy links or use link networks, so no hidden risk builds up in your backlink profile. If the last agency built bad links, we audit them first, because a clean-up may be the fastest win.",
			},
			{
				question: "How do we rank across Chicago, the suburbs and Northwest Indiana?",
				answer: "Start with a Google Business Profile for each real location, kept complete and consistent. Google ranks local results mainly on relevance, distance and prominence, so one profile won’t rank equally in the Loop and in Schaumburg. Add a location page for each office with local detail that’s true of that office. Thin pages that only swap the city name can count as doorway pages under Google’s spam policies.",
			},
			{
				question: "Do you offer affordable SEO for small Chicago businesses?",
				answer: "Yes. Our plans start at $599 a month. On a small budget, focus matters more than volume. We pick the one or two services or product lines with the best margins and make those pages the strongest in your market. Then we widen the scope as results come in.",
			},
		],
	},

	ourClients: ourClientsSection,

	getQuote: true,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default ChicagoSeoCompany;
