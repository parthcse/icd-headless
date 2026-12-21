const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('../index').ServiceData} */
const AustinSeo = {
	slug: "austin-seo-company",
	pageTitle: "Austin SEO Company | SEO Services That Grow Leads & Sales",
	metaDescription: "Austin SEO services tied to leads, pipeline and revenue, with in-house developers for Shopify, WooCommerce and WordPress. Get a free Austin SEO audit.",

	banner: {
		heading: "Austin SEO Company Built to Grow Leads and Sales",
		paragraphs: [
			"Austin has no shortage of SEO agencies. What’s scarce is SEO you can see in your pipeline. Icecube Digital ties every keyword, page and fix to qualified leads, booked calls or online orders, and reports what each one cost you. Our SEO strategists and eCommerce developers work on one team, so the problems we find get fixed on your site, not parked in someone else’s backlog. You get visibility in organic search, Google Maps and AI answers, measured in revenue.",
		],
		ctaLabel: "Get My Free SEO Revenue Audit",
		ctaHref: "popup",
		formTitle: "Get a Free Austin SEO Plan",
		formSubtitle: "No obligation. The audit is yours to keep.",
		formButtonLabel: "Get My Free Plan",
		btnArrow: BTN_ARROW,
	},

	milestone: milestoneSection,

	seoAuditForm: {
		eyebrow: "Get Your Free",
		title: "Austin SEO Revenue Audit",
		intro: "One report, five answers:",
		bullets: [
			"Which of your page-two rankings are closest to page one, and what each could be worth in leads or sales",
			"The technical problems holding your site back, with a fix estimate from our developers",
			"Whether calls, form fills and orders from organic search are being tracked correctly",
			"Where you appear in Google Maps across the Austin metro, from Georgetown to San Marcos",
			"Whether ChatGPT and Google’s AI Overviews mention you for your main buying questions",
		],
		buttonLabel: "Request My Audit",
		image: "/assets/photos/seo-form.png",
		imageAlt: "",
	},

	information: {
		eyebrow: "What Makes Austin",
		title: "a Hard Search Market to Win",
		cards: [
			{
				blocks: [
					{
						type: "p",
						text: "Most of Austin’s growth now happens outside the city. The five-county metro added 53,796 residents between July 2024 and July 2025, the sixth-largest gain in the country, according to Census Bureau estimates. It now has 2.62 million people. The city of Austin grew by only 4,025 people. Hutto, Kyle, Georgetown and Round Rock each grew between 4% and 8% that year, compared with 0.4% for the city. Google ranks local results partly by distance, so a business that ranks well downtown can be invisible to buyers in Leander or Kyle.",
					},
					{
						type: "p",
						text: "Many of those buyers are new in town. About 162,000 people moved into the metro from outside it in one year. That is the highest share of newcomers among the 50 largest U.S. metros, according to Opportunity Austin’s analysis of Census survey data. Newcomers don’t have a go-to dentist, roofer or accountant yet, so they search. And competition for those searches keeps growing. Business applications in the five metro counties rose 14% in 2025, to 68,812. Austin startups raised a record $7.19 billion in venture funding the same year, according to Crunchbase.",
					},
					{
						type: "p",
						text: "The click itself is also harder to earn. A 2025 Pew Research Center study found that Google users clicked a traditional search result on 8% of visits when an AI summary appeared. Without one, they clicked on 15%. Ranking still matters. But being cited in the answer, and converting the visitors who do click, matter more than they used to.",
					},
					{
						type: "p",
						text: "What that means for your SEO plan:",
					},
					{
						type: "ul",
						items: [
							"Start with what a lead or order is worth, then choose keywords. Traffic that can’t convert is a cost, not an asset.",
							"Build visibility where your buyers live and work, including the suburbs where the metro is growing fastest.",
							"Answer buying questions in the first lines of your pages, so Google, AI Overviews and AI assistants can quote you.",
						],
					},
					{
						type: "p",
						text: "We build that plan from your data, not a template: your Search Console queries, Google Ads search terms, CRM close rates and analytics. Every task is ranked by the revenue it can move, and your SEO consultant walks you through the reasoning.",
					},
				],
			},
		],
		ctaLabel: "Show Me Where I Can Win in Austin",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	achievements: achievementsSection,
	

	leftIconBox: {
		eyebrow: "Your Business Model Decides",
		title: "What Austin SEO Should Deliver",
		subtitle: "The right goal for a SaaS company would be the wrong goal for a roofer. We set targets by business model, then build the plan around them.",
		items: [
			{
				icon: "/assets/icons/app-square.svg",
				title: "SaaS and Tech Companies: Pipeline, Not Pageviews",
				body: "A blog post with 10,000 visits and no demo requests won’t help at your next board meeting. We prioritize the pages buyers read just before they talk to sales: comparisons, alternatives, integrations, pricing and use cases. We track demo requests and pipeline by landing page, and we fix the JavaScript rendering problems that keep app-style sites out of Google.",
			},
			{
				icon: "/assets/icons/minicart.svg",
				title: "eCommerce and DTC Brands: Revenue per Visit",
				body: "For online stores, the money is in category and product pages, not blog traffic. We clean up faceted navigation and duplicate URLs, add product structured data and speed up templates. We also keep your Google Merchant Center feed healthy, so products appear in free listings. Success is measured in organic orders and revenue by category.",
			},
			{
				icon: "/assets/icons/home.svg",
				title: "Home and Local Services: Booked Jobs Across the Metro",
				body: "Plumbers, roofers, HVAC and cleaning companies win on calls, not clicks. We optimize your Google Business Profile, build steady review growth and create genuinely useful pages for the suburbs you serve, from Cedar Park to Kyle. Then we track calls and booked jobs by area, so you can see which neighborhoods pay back.",
			},
			{
				icon: "/assets/icons/shield-check.svg",
				title: "Legal, Medical and Financial Practices: Trust First",
				body: "Google holds health, legal and money topics to a higher standard of trust. We show the credentials and real experience behind your content and keep your practice details consistent across the web. Our tracking setup keeps patient and client information out of ad and analytics tools. The goal is more qualified consultations, not more anonymous traffic.",
			},
		],
	},

	cta: {
		text: "Not sure which of these fits your business? Get a straight answer on a free strategy call.",
		ctaLabel: "Book My Free Call",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	topIconBox: {
		eyebrow: "Austin SEO Services",
		title: "From Strategy to Shipped Fixes",
		subtitle: "You won’t need all nine. Your audit shows which ones will pay back first, and one team of strategists, writers and developers delivers them.",
		columns: 3,
		items: [
			{
				icon: "/assets/icons/gear.svg",
				title: "Technical SEO, Implemented",
				body: [
					"Crawling, indexing, Core Web Vitals, JavaScript rendering, redirects and structured data. Our developers make the fixes in your CMS or codebase, so you aren’t paying one vendor to find problems and waiting on another to fix them. ",
					{
						text: "Explore technical SEO services",
						href: "/technical-seo-services/",
					},
				],
			},
			{
				icon: "/assets/icons/minicart.svg",
				title: "eCommerce SEO",
				body: [
					"eCommerce SEO services for Shopify, Magento and WooCommerce stores in Austin: category and product page optimization, faceted navigation control, product schema and Merchant Center listings. We report organic revenue by category, not just sessions. ",
					{
						text: "Explore eCommerce SEO services",
						href: "/ecommerce-seo-services/",
					},
				],
			},
			{
				icon: "/assets/icons/web.svg",
				title: "WordPress and WooCommerce SEO",
				body: [
					"Slow themes, plugin conflicts, duplicate archive pages and schema clashes hold many WordPress sites back. Our Woo-certified developers fix them at the source, then build the pages that rank for your buyers’ searches. ",
					{
						text: "Explore WordPress SEO services",
						href: "/wordpress-seo-service/",
					},
				],
			},
			{
				icon: "/assets/icons/home.svg",
				title: "Local SEO for the Austin Metro",
				body: [
					"Google Business Profile optimization, review strategy, citation cleanup and useful service-area pages. We measure your Maps visibility across the metro, not from one downtown pin, and report calls by area. ",
					{
						text: "Explore local SEO services",
						href: "/local-seo-services/",
					},
				],
			},
			{
				icon: "/assets/icons/app-square.svg",
				title: "B2B and SaaS SEO",
				body: [
					"Bottom-of-funnel pages that reach buyers close to a decision, technical fixes for app-style sites, and attribution that ties demo requests and pipeline to the pages that produced them. ",
					{
						text: "Explore SaaS marketing services",
						href: "/saas-digital-marketing-agency/",
					},
				],
			},
			{
				icon: "/assets/icons/note-edit.svg",
				title: "Content Built on Real Expertise",
				body: [
					"Service pages, guides and FAQs written with input from your team, so they carry the first-hand experience Google looks for. Each page answers a real buyer question and gives the reader a clear next step. ",
					{
						text: "Explore on-page SEO services",
						href: "/on-page-seo-services/",
					},
				],
			},
			{
				icon: "/assets/icons/search-link.svg",
				title: "Digital PR and Link Earning",
				body: [
					"Mentions and links from industry publications, Texas business media, associations and partners. We earn them with useful data and stories, never with link farms or paid networks. ",
					{
						text: "Explore off-page SEO services",
						href: "/off-page-seo-services/",
					},
				],
			},
			{
				icon: "/assets/icons/ai-search.svg",
				title: "AI Search Optimization (AEO and GEO)",
				body: [
					"Get named in the answers buyers read before they click: Google’s AI Overviews and AI Mode, ChatGPT, Perplexity and Gemini. We write answer-first content, align your business details across the web and check every month which buying prompts mention you. ",
					{
						text: "Explore AI SEO services",
						href: "/ai-seo-services/",
					},
				],
			},
			{
				icon: "/assets/icons/seo-monitor.svg",
				title: "Conversion Rate Optimization and Lead Tracking",
				body: [
					"GA4 key events, call tracking, CRM integration and landing page testing. Your monthly report starts with leads, orders and cost per lead, so you can see which searches pay. ",
					{
						text: "Explore conversion rate optimization",
						href: "/conversion-rate-optimization-services/",
					},
				],
			},
		],
	},

	checkList: {
		eyebrow: "Is Icecube Digital the Right",
		title: "Austin SEO Agency for You?",
		subtitle: [
			"We’re a strong fit if you sell something people search for and know roughly what a lead or order is worth. It also helps if you want one team to plan the SEO and fix the website. We do our best work with eCommerce brands, B2B and SaaS companies, and service businesses with clear growth targets.",
			"We’re not the right fit if you want the cheapest month-to-month plan or a promise of #1 rankings. We also won’t pretend to be local: our team works from Ahmedabad, India, and our US office is in Sunnyvale, California. What we offer instead is 14+ years of eCommerce and SEO experience, published pricing and reporting that connects your spend to results.",
		],
		iconSize: "small",
		benefitsLeft: [
			"SEO strategists and Shopify, Magento, WooCommerce and WordPress developers on one team",
			"Monthly reports that start with leads, orders, revenue and cost per lead",
			"Published pricing: $599 to $5,000 a month for most US businesses",
		],
		benefitsRight: [
			"White-hat methods only, and no ranking guarantees, because no one can honestly give one",
			"You own the content, accounts and data we create for you",
		],
	},

	// Doc section 10 (verified case study) is still a placeholder, so this block is unchanged until it is final.
	imageText: {
		eyebrow: "Best Result With Our",
		title: "Austin SEO Experts",
		image: "/assets/photos/austin-seo-experts.png",
		imageAlt: "",
		paragraphs: [
			"A leading food wholesale business picked Icecube Digital to take rankings to the next level in order to attain all-time sales highs. Organic traffic surged by more than 460% in a year, with more than 10,000 new keywords ranking on Google.",
			"As a well-known company in the firewood industry, they needed an established and trustworthy company to drive more customers to their online store. After having multiple proposals from various companies, they chose Icecube Digital to handle their entire digital marketing campaign and were very pleased with their decision. Our cohesive team of Austin SEO experts began SEO efforts by doing competitor research, identifying core business keywords, fixing page load speed, building links, blog outreach, and fixing URL architecture issues. Quarter over Quarter we increased organic traffic, sessions, and revenue. Fergal’s site saw phenomenal success with our strategic SEO efforts.",
		],
	},

	ctaSecondary: {
		text: "Send us your website. We’ll send back the fixes worth the most revenue, ranked, free.",
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	testimonials: {
		eyebrow: "Hear It From",
		title: "Our Clients",
		testimonialSlug: "christian-marcello",
	},

	faq: {
		eyebrow: "Austin SEO",
		title: "FAQs",
		items: [
			{
				question: "How much does an Austin SEO company cost?",
				answer: "At Icecube Digital, managed SEO plans run from $599 to $5,000 a month. Hourly consulting is $100 to $300, and one-time projects run $5,000 to $30,000. Three questions decide where you land. How hard are your searches to win? How much development work does your site need? How many services, products or locations need their own pages? A single-location HVAC company and a SaaS company selling nationwide need very different plans. Judge any quote by its payback period, not its monthly fee. We price after the free audit, so the scope is clear before you sign.",
			},
			{
				question: "How soon will SEO produce leads for my Austin business?",
				answer: "SEO works at three speeds. Fast: tracking fixes work the day they go live, and fixes to indexing, titles and descriptions take effect once Google recrawls the pages. Google says recrawling can take a few days to a few weeks. Medium: pages already on page two often reach page one within one to two months. Slow: new pages for competitive searches like “Austin [service]” usually need four to nine months. That’s why our engagements have a six-month minimum, and why we plan the first 90 days around the fast and medium wins.",
			},
			{
				question: "Do I need to hire an SEO agency located in Austin?",
				answer: "Only if in-person meetings matter to you, and you won’t lack local options: the Census Bureau counted 798 marketing consulting firms in the Austin metro in 2023. In local results, Google weighs your business’s relevance, distance and prominence; your agency’s address isn’t part of that. What matters is whether your partner understands Austin’s search market, can fix your site quickly and reports results you can check. Our team works from Ahmedabad, India, and Sunnyvale, California, and serves US businesses remotely.",
			},
			{
				question: "Why a six-month minimum when other Austin agencies offer month-to-month?",
				answer: "Because the work compounds. Content, links and technical changes take weeks to be crawled and months to reach full effect. A six-month term lets us do the work in the right order instead of chasing quick wins to justify the next invoice. You still see progress every month in leads, orders and revenue, and the first 90 days are planned around early wins.",
			},
			{
				question: "Is an Austin SEO consultant or an SEO firm the better choice?",
				answer: "A solo consultant can be a good fit for strategy and audits on a small site. A firm makes more sense when the work spans content, technical fixes, development, local listings and reporting, because one person rarely does all of it well. Whoever you talk to, whether an Austin SEO expert, firm or consultant, ask who will do each task, who changes the code and how results are reported. With us, you get a dedicated SEO consultant backed by writers and developers on the same team.",
			},
			{
				question: "Do you handle SEO for Shopify, WooCommerce, Magento and WordPress sites?",
				answer: "Yes. We’ve built and optimized eCommerce sites for more than 14 years. Our developers hold Magento and WooCommerce certifications, and we’re a Shopify Partner. So common platform problems get fixed by the team that finds them: duplicate collection URLs, faceted navigation, slow themes, plugin conflicts and broken product schema.",
			},
			{
				question: "What should my business measure instead of rankings?",
				answer: "Measure what pays the bills. For an online store, that’s organic orders and revenue. For a SaaS or B2B company, it’s demo requests, trials and pipeline from organic search. For a service business, it’s calls, booked jobs and cost per booked job. Rankings and traffic are still useful early signals. For ROI, track the payback period: the number of months until the gross profit from organic leads or orders covers what you’ve invested in SEO.",
			},
			{
				question: "How do we get recommended in ChatGPT, Perplexity and Google’s AI Overviews?",
				answer: "The same way you earn rankings: pages that are easy to crawl, quote and trust. There’s no special file or markup that gets you in. Google says a page needs nothing extra to appear in AI Overviews or AI Mode beyond being indexed and eligible to show a snippet in Search. ChatGPT search leaves out sites that block OpenAI’s search crawler, OAI-SearchBot, so check your robots.txt. After that, the work is what wins buyers anyway. Put a direct answer to each buying question near the top of the page. Keep your business details identical everywhere you’re listed. Earn mentions on the review sites and publications these tools cite. We test your main buying prompts every month and report which ones name you.",
			},
			{
				question: "Should we spend on Google Ads or SEO?",
				answer: "Usually both, in sequence. Ads deliver leads this week and show which searches turn into customers. SEO lets you win those same searches without paying for every click. As organic rankings for your best-converting keywords improve, you can test lower bids on them and move budget to terms you can’t win organically yet. What you want is a lower cost per lead across both channels, not an ad budget of zero.",
			},
			{
				question: "What happens after I send the audit form?",
				answer: "An SEO strategist reviews your site, your main competitors and, if you share access, your Search Console and analytics data. You get the findings as a written report, with a call to go through them. Sometimes the audit shows that SEO isn’t the best next step, for example when tracking is broken or the site needs rebuilding first. If so, we’ll tell you. If SEO is the right move, the proposal shows what we’ll do in the first 90 days, what it costs each month and how we’ll measure payback. Nothing starts until you approve it.",
			},
		],
	},

	ourClients: ourClientsSection,

	getQuote: true,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default AustinSeo;
