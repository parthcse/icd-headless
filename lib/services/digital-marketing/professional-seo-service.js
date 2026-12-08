const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('./index').ServiceData} */
const ProfessionalSeoService = {
	slug: "seo-search-engine-optimization",
	pageTitle: "Professional SEO Services in USA | Best SEO Company | Icecube",
	metaDescription: "Get the best SEO services in USA from a professional SEO company: technical, ecommerce, local and AI search SEO, monthly reporting and plans from $599/month.",

	banner: {
		heading: "Professional SEO Services in the USA That Turn Rankings Into Revenue",
		paragraphs: [
			"Professional SEO services help businesses grow qualified organic traffic, leads, and revenue through technical SEO, content optimization, keyword strategy, and link building.",
			"Icecube Digital combines expert-led strategy with AI-assisted execution to improve visibility across Google, ChatGPT, Perplexity, Gemini, and AI Overviews. Since 2008 we have helped 500+ businesses grow, and our in-house developers can implement the technical fixes we recommend on Shopify, Magento, WordPress and WooCommerce sites.",
		],
		checklistItems: [
			"Data-driven SEO strategy aligned to revenue, not vanity metrics",
			"AI-assisted execution for faster keyword, content and technical work",
			"Built to earn citations in AI Overviews and LLM answers (GEO/AEO)",
			"Transparent monthly reporting tied to leads and ROI",
			"White-hat methods only, with clear terms agreed before work starts",
		],
		closingParagraph: "Book a free SEO + AI-visibility audit and get clarity on your revenue potential within 48 hours.",
		ctaLabel: "Send me a proposal",
		ctaHref: "popup",
		phoneLabel: "Call Us +91 9106060593",
		phoneHref: "tel:+919106060593",
		formTitle: "Get Your Free AI SEO Audit",
		btnArrow: BTN_ARROW,
	},

	topIconBoxSecondary: {
		eyebrow: "What Your Free SEO",
		title: "Audit Covers",
		contentAlign: "left",
		items: [
			{
				icon: "/assets/icons/seo-monitor.svg",
				title: "Technical Health",
				body: "Crawl and indexation issues, Core Web Vitals, structured data and mobile usability.",
			},
			{
				icon: "/assets/icons/ai-analytics.svg",
				title: "Keyword Position",
				body: "Where you rank today for your money keywords and where competitors outrank you.",
			},
			{
				icon: "/assets/icons/edit-board.svg",
				title: "Content Gaps",
				body: "Buyer questions your pages do not answer yet.",
			},
			{
				icon: "/assets/icons/search-link.svg",
				title: "Authority",
				body: "Your backlink profile and brand mentions compared with your top competitors.",
			},
			{
				icon: "/assets/icons/ai-spark.svg",
				title: "AI Visibility",
				body: "Whether ChatGPT, Gemini and Google AI Overviews mention your brand for your main services.",
			},
		],
	},

	milestone: milestoneSection,

	achievements: achievementsSection,

	caseStudy: {
		eyebrow: "SEO",
		title: "Case Studies",
		subtitle: [
			"These results come from SEO and website work for clients across ecommerce and lead generation. Each card shows what changed and what our team did.",
		],
		postIds: [56589, 56585, 56582],
		caseStudyCtaLabel: "More Case Studies",
		caseStudyCtaHref: "/case-studies/",
		btnArrow: BTN_ARROW,
	},

	plainText: {
		eyebrow: "What Are Professional",
		title: "SEO Services?",
		contentAlign: "center",
		blocks: [
			{ text: "Professional SEO services are done-for-you search engine optimization delivered by a specialist agency, covering technical SEO, on-page optimization, keyword research, content, link building, and reporting. The goal is sustainable organic visibility that produces leads, sales, and revenue measured against business outcomes, not impressions. Modern SEO now includes AI search optimization (GEO/AEO), structuring content so AI engines like Google AI Overviews, ChatGPT, Perplexity, and Gemini cite your brand in their answers. The two work together: strong SEO makes you discoverable, AEO makes you extractable, and GEO makes you citable." },
		],
		ctaLabel: "Talk to an SEO Specialist",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	seoAuditForm: {
		eyebrow: "Get Your FREE",
		title: "SEO Audit Report Now!",
		image: "/assets/photos/seo-form.png",
		imageAlt: "",
	},

	infoBox: {
		eyebrow: "Why Most SEO",
		title: "Campaigns Fail",
		subtitle: [
			"SEO delivers results, but what does not work is SEO conducted without a proper foundation, research or ongoing commitment. Most companies experiencing issues with organic growth are making multiple and cumulative mistakes that are easy to spot and correct by an experienced SEO team.",
		],
		items: [
			{
				title: "Invisible to Google Despite Having a Great Website",
				body: "A good website can still rank poorly, even with the right tech in place. When search engines cannot fully understand your website, you lose traffic and many thousands of visitors monthly.",
			},
			{
				title: "Traffic That Does Not Convert Into Leads",
				body: "Traffic numbers don't matter unless visitors convert into buyers. A broad keyword strategy may generate interest, but not real purchase intent. Without targeted content and properly optimized webpages, even if you have great traffic, the business results are poor.",
			},
			{
				title: "Ranking Drops After Google Core Updates",
				body: "Content-light and shortcut websites drop severely after big Google updates, and these websites take much longer to recover than expected. It is best practice to always have a properly architected website from the very beginning.",
			},
			{
				title: "Wasted Budget on SEO With No Clear ROI",
				body: "Many businesses invest in SEO for months without any measurable results. This happens when there is a lack of clarity with your strategies, and reporting is vague. Therefore, your investment turns into a long-term cost, rather than providing trackable returns.",
			},
			{
				title: "Technical SEO Issues Holding Back Rankings",
				body: "Slow site speed, broken links, duplicate meta tags, and poor Core Web Vitals can significantly impact your rankings and overall performance. Failing to address the technical issues that exist over time creates a significant disadvantage over stronger competitors.",
			},
			{
				title: "Competitors Outranking You on Every Key Term",
				body: "When competitors consistently appear above your site for high-intent searches, they capture the pipeline that should be yours. Without a clear competitive SEO strategy, this gap continues to grow over time.",
			},
		],
	},

	topIconBox: {
		eyebrow: "Our Professional",
		title: "SEO Services",
		subtitles: [
			"Icecube Digital is an experienced SEO services company, providing every aspect of a successful organic strategy in one place. No two client relationships are the same, and each strategy is built around a tailor-made approach based on your specific marketplace and objectives.",
		],
		columns: 3,
		items: [
			{
				icon: "/assets/icons/html-code.svg",
				title: "Technical SEO Audit and Optimization",
				body: [
					"Technical SEO makes your site easy for Google and AI crawlers to read, render, and index. We execute comprehensive site crawls to evaluate site architecture, page speed, Core Web Vitals, indexation and structured data, including JavaScript-rendered sites, faceted navigation, international set-ups and site migrations. Issues found are prioritized by revenue impact and then resolved in a structured sprint, with our developers implementing fixes where you need them. Learn more about our ",
					{ text: "technical SEO", href: "/technical-seo-services/" },
					" work. ",
					{ bold: "Result:" },
					" A technically optimized website that Google can crawl, index, and rank efficiently.",
				],
			},
			{
				icon: "/assets/icons/copy.svg",
				title: "On-Page SEO and Content Optimization",
				body: [
					"On-page SEO aligns each page to one search intent so it ranks for the exact queries buyers type. Every page is evaluated based on its keyword alignment, content depth, internal linking and user experience signals. Our experts will rewrite or restructure underperforming pages, using search intent data to ensure that you rank for the exact queries your target audience is typing in. ",
					{ bold: "Result:" },
					" Higher rankings for high-intent keywords and improved on-page conversions.",
				],
			},
			{
				icon: "/assets/icons/smart-search.svg",
				title: "Keyword Research and Strategy",
				body: [
					"Keyword research maps the terms your buyers use across awareness, consideration, and purchase, then prioritizes the highest-ROI ones first. This produces a prioritized roadmap of how to target the highest value opportunities first, creating a faster return on your SEO spend compared to spending months on low-value search terms. ",
					{ bold: "Result:" },
					" Targeting the right keywords that drive qualified traffic and faster ROI.",
				],
			},
			{
				icon: "/assets/icons/web.svg",
				title: "Off-Page SEO, Link Building and Brand Mentions",
				body: [
					"Off-page SEO builds the authority Google and AI engines use to decide who to trust. We earn editorially placed links from relevant publications, build consistent business citations, grow brand mentions on the sources AI engines read, and help you collect reviews. Our team follows a white-hat approach that values quality over quantity. ",
					{ bold: "Result:" },
					" Strong domain authority that helps you outrank competitors in competitive search results.",
				],
			},
			{
				icon: "/assets/icons/www.svg",
				title: "Local SEO Services",
				body: [
					"Local SEO gets you into the map pack and “near me” results. We optimize your Google Business Profile categories and content, build local citations, set up review requests, and create geo-targeted location pages so you show in the maps section to people searching for your products or services. ",
					{ bold: "Result:" },
					" Increased visibility in local searches and more high-intent leads from your target area.",
				],
			},
			{
				icon: "/assets/icons/minicart.svg",
				title: "eCommerce SEO",
				body: [
					"eCommerce SEO optimizes product and category pages to capture commercial-intent searches. We handle category and product page optimization, faceted navigation and crawl budget, product variants, out-of-stock and discontinued pages, product schema markup, and redirects during platform migrations. ",
					{ bold: "Result:" },
					" Higher product visibility, increased organic sales, and improved conversion rates.",
				],
			},
			{
				icon: "/assets/icons/ai-enterprise.svg",
				title: "Enterprise SEO",
				body: [
					"Enterprise SEO manages search for large catalogs, multi-store and multi-market brands, and sites where many teams publish content. We set crawl and indexation rules at scale, plan SEO-safe migrations and replatforms, standardize templates and structured data, and agree SEO checks with your developers and content teams. For high-volume Shopify Plus stores, see our ",
					{ text: "Shopify Plus SEO services", href: "/shopify-plus-seo-services/" },
					". ",
					{ bold: "Result:" },
					" Stable indexation and revenue across every section of a large site.",
				],
			},
			{
				icon: "/assets/icons/note.svg",
				title: "Content Strategy and SEO Copywriting",
				body: [
					"As a dedicated SEO services agency, our writers write blog articles, landing pages and resource content that are built on search intent data and competitive gap analysis. All of these optimize your website to earn rankings and drive engagement, establishing authority for your website while consistently driving qualified visitors to your site. ",
					{ bold: "Result:" },
					" Consistent organic traffic growth and stronger topical authority.",
				],
			},
			{
				icon: "/assets/icons/pie-chart.svg",
				title: "SEO Analytics and Reporting",
				body: [
					"With our analytics and reporting tools, we track rankings, organic traffic, lead attribution and conversion data. Monthly reporting turns SEO metrics into easy-to-understand business language, giving your business complete transparency into the SEO work performed for you. ",
					{ bold: "Result:" },
					" Clear insights into performance, ROI, and data-driven decision making.",
				],
			},
		],
	},

	checkListSecondary: {
		eyebrow: "SEO for Shopify, Magento, WordPress and",
		title: "WooCommerce Stores",
		subtitle: "Most SEO agencies send you a list of fixes and wait for your developers. Our SEO team works next to our own Shopify, Magento and WordPress developers, so technical recommendations are implemented, tested and released without a hand-off delay.",
		columns: 2,
		iconSize: "small",
		benefits: [
			[
				{ bold: "Shopify:" },
				" theme speed, duplicate collection URLs, structured data and app bloat, through our ",
				{ text: "Shopify SEO services", href: "/shopify-seo-service/" },
			],
			[
				{ bold: "Magento and Adobe Commerce:" },
				" layered navigation, crawl budget, Hyvä performance and migrations, through our ",
				{ text: "Magento SEO services", href: "/magento-seo-services/" },
			],
			[
				{ bold: "WordPress:" },
				" site architecture, Core Web Vitals, schema and plugin conflicts, through our ",
				{ text: "WordPress SEO services", href: "/wordpress-seo-service/" },
			],
			[
				{ bold: "WooCommerce:" },
				" product and category structure, filters and checkout speed, through our ",
				{ text: "WooCommerce SEO services", href: "/woocommerce-seo-service/" },
			],
		],
	},

	tableBasic: {
		eyebrow: "Which Type of SEO Does Your",
		title: "Business Need?",
		columns: ["Type of SEO", "Best for", "Main work", "What success looks like"],
		colWidths: ["17%", "25%", "30%", "28%"],
		contentAlign: "left",
		rows: [
			[
				"Local SEO",
				"Businesses serving customers in specific cities or regions",
				"Google Business Profile, citations, reviews, location pages",
				"More calls, direction requests and map pack visibility",
			],
			[
				"National SEO",
				"Service businesses selling across the US",
				"Technical fixes, service pages, content, links",
				"Rankings and leads for service and industry terms",
			],
			[
				"eCommerce SEO",
				"Online stores",
				"Category and product optimization, faceted navigation, schema",
				"Organic transactions and revenue",
			],
			[
				"Enterprise SEO",
				"Large, multi-store or multi-market sites",
				"Crawl management, governance, migrations",
				"Stable indexation and revenue across sections",
			],
			[
				"AI search optimization",
				"Brands that want to be named in AI answers",
				"Answer-first content, entity consistency, brand mentions",
				"Citations in AI Overviews, ChatGPT and Gemini",
			],
		],
	},

	processSteps: {
		eyebrow: "Our SEO",
		title: "Process",
		columns: 2,
		subtitle: [
			[
				"Our projects follow an open, milestone-driven process with a regular client communication loop throughout each engagement. As a ",
				{ bold: "professional SEO agency" },
				", we treat each SEO program as a live business project, with checkpoints your team can monitor and validate.",
			],
		],
		steps: [
			{
				title: "Business Discovery and Goal Mapping",
				body: [
					"We start by understanding your business model, revenue objectives, ideal customers, and existing online presence. ",
					{ bold: "You receive:" },
					" agreed goals, KPIs and access set-up for GA4 and Search Console.",
				],
			},
			{
				title: "Technical SEO Audit and Baseline Assessment",
				body: [
					"A thorough technical scan pinpoints any flaws preventing your website from ranking. ",
					{ bold: "You receive:" },
					" a prioritized audit report your technical team can act on.",
				],
			},
			{
				title: "Keyword and Competitor Research",
				body: [
					"We identify keyword opportunities based on competitor performance, content gaps, and search intent. ",
					{ bold: "You receive:" },
					" a keyword map that assigns each target query to one page.",
				],
			},
			{
				title: "On-Page Optimization and Content Strategy",
				body: [
					"We optimize your webpages based on audit findings and build a content strategy supported by a structured monthly calendar. ",
					{ bold: "You receive:" },
					" optimized pages and a content calendar you approve.",
				],
			},
			{
				title: "Link Building and Authority Growth",
				body: [
					"We run a steady white-hat link-building campaign to secure authority through earned placements. ",
					{ bold: "You receive:" },
					" a log of every link in your monthly report.",
				],
			},
			{
				title: "Performance Tracking and Continuous Optimization",
				body: "You receive a detailed monthly report covering rankings, traffic, leads, and ROI, and we agree the next month's priorities with you.",
			},
		],
	},

	tableBasicSecondary: {
		eyebrow: "Your First 90 Days of SEO With",
		title: "Icecube Digital",
		columns: ["Period", "What we do", "What you receive"],
		colWidths: ["14%", "48%", "38%"],
		contentAlign: "left",
		rows: [
			[
				"Month 1",
				"Discovery, technical audit, analytics checks, keyword and competitor research, urgent technical fixes",
				"Audit report, keyword map, baseline report",
			],
			[
				"Month 2",
				"On-page optimization of priority pages, technical fixes released, Google Business Profile work for local clients",
				"Optimized pages, fix log, content calendar",
			],
			[
				"Month 3",
				"Content publishing, link building and brand mentions, AI visibility checks",
				"First full monthly report and the plan for the next quarter",
			],
		],
	},

	imageText: {
		eyebrow: "What to Expect From",
		title: "SEO, and When",
		image: "/assets/photos/seo-results-timeline.svg",
		imageAlt: "SEO results timeline: foundation and first AI citations in months 0 to 3, ranking gains in months 3 to 6, traffic and lead growth in months 6 to 12",
		paragraphs: [
			"SEO compounds over time, so the first months build the foundation rather than the final results. Most businesses see significant ranking gains after three to six months, with traffic and lead growth following in six to twelve months. Sites with heavy technical debt or very competitive keywords take longer; sites with a sound foundation and clear content gaps often move faster. Initial AI citations can appear within six to twelve weeks of structured implementation. Alongside SEO, our content marketing services can speed up topical coverage.",
		],
		ctaLabel: "Request a Free Quote",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	leftIconBox: {
		eyebrow: "AI Search Optimization: Get Cited in AI Overviews, ChatGPT, Perplexity and Gemini",
		title: "(GEO/AEO)",
		subtitle: [
			[
				"AI search optimization, also called GEO (Generative Engine Optimization) and AEO (Answer Engine Optimization), is how we get your brand named inside AI-generated answers, not just the blue links below them. With AI Overviews appearing on a large share of searches and millions of people asking ChatGPT for recommendations every week, being absent from the answer means being invisible at the moment of decision. AI won't replace expert SEO strategy; it changes where visibility happens. Explore our dedicated ",
				{ text: "Answer Engine Optimization services", href: "/answer-engine-optimization-aeo-services/" },
				" and ",
				{ text: "AI SEO services", href: "/ai-seo-services/" },
				".",
			],
		],
		items: [
			{
				icon: "/assets/icons/speed.svg",
				title: "AI-Optimized Content for Google AI Overviews",
				body: "Google shows AI-written summaries at the top of its results more and more often. Our team creates content that meets the criteria for being included in an AI Overview, so your brand can reach customers even when they do not click through.",
			},
			{
				icon: "/assets/icons/smart-search.svg",
				title: "Predictive Keyword and Intent Mapping",
				body: "Using AI-powered tools, we forecast which keywords are likely to grow while competition is still low, so you can start optimizing for them ahead of competitors.",
			},
			{
				icon: "/assets/icons/note.svg",
				title: "Structured Data and Schema for AI Crawlers",
				body: "AI-driven search engines depend significantly on structured data for understanding page content. We optimize your schema markup on the most important page types so search engines and AI crawlers can understand your content.",
			},
			{
				icon: "/assets/icons/result.svg",
				title: "Automated Competitive Gap Discovery",
				body: "We use AI to analyze how competitors outperform you on keywords, content and authority. You receive an organized report of growth opportunities ranked by expected return.",
			},
			{
				icon: "/assets/icons/html-code.svg",
				title: "AI-Enhanced Technical Auditing and Issue Detection",
				body: "Traditional crawls only uncover issues. Our AI-assisted technical analysis also sorts them by their impact on revenue, so you know what to fix first.",
			},
			{
				icon: "/assets/icons/copy.svg",
				title: "Answer-First Content Built for Citation",
				body: "AI engines extract the first sentence of a clearly structured section. We rewrite your priority pages so each section opens with the direct answer, backed by specific data, named sources, and clean headings, the format LLMs cite most often.",
			},
			{
				icon: "/assets/icons/award-badge.svg",
				title: "Brand-Mention & Entity Authority Building",
				body: "AI models decide who to cite using third-party signals, mentions, reviews, and consistent entity data across the web, often more than raw backlinks. We build your presence on the sources AI engines trust so your brand surfaces even when the answer doesn't link your site.",
			},
		],
	},

	leftIconBoxSecondary: {
		eyebrow: "Why Choose Icecube Digital as Your",
		title: "SEO Company",
		subtitle: "We focus on long-term growth and sustainable results, with an approach built on expertise, consistency, and measurable performance.",
		items: [
			{ icon: "/assets/icons/ai-target.svg", title: "US-Focused Strategy", body: "We align your SEO strategy with how your US audience searches, ensuring better engagement, higher conversions, and market-specific relevance. Our team has a US presence and a delivery team in Ahmedabad, India." },
			{ icon: "/assets/icons/timer.svg", title: "SEO Experience Since 2008", body: "Our team has worked through every major algorithm change since Panda and Penguin." },
			{ icon: "/assets/icons/user-team.svg", title: "500+ Clients Served", body: "We've worked with jewelry, furniture, automotive, eCommerce, fashion and professional services businesses, and more." },
			{ icon: "/assets/icons/home.svg", title: "SEO and Development Under One Roof", body: "Search is our core discipline, and because we also run content, development and CRO in-house, every recommendation can be implemented, not just suggested." },
			{ icon: "/assets/icons/ai-support.svg", title: "Dedicated Account Manager", body: "Every client has a named account manager, and you get access to your GA4 and reporting tools." },
			{ icon: "/assets/icons/cup.svg", title: "Verified Clutch Rating", body: "We have a 5-star rating on Clutch according to verified client reviews." },
			{ icon: "/assets/icons/shield-check.svg", title: "White-Hat Practices Only", body: "All tactics follow Google's search essentials and spam policies, with no exceptions." },
			{ icon: "/assets/icons/checklist.svg", title: "Clear Terms", body: "SEO engagements start with a 6-month minimum term, the time real SEO needs to show results, with transparent monthly reporting throughout." },
		],
	},

	tableBasicTertiary: {
		eyebrow: "How to Evaluate an SEO Company",
		title: "Before You Sign",
		subtitle: "Ask every agency on your shortlist these six questions. Here is how we answer them.",
		columns: ["Question to ask", "Why it matters", "Our answer"],
		colWidths: ["30%", "30%", "40%"],
		contentAlign: "left",
		rows: [
			[
				"Can you show results with the work behind them?",
				"Percentages without actions cannot be checked",
				"Each case study above states what we changed",
			],
			[
				"Will we own and see our data?",
				"You should never lose access to your history",
				"GA4, Search Console and tool access are shared with you",
			],
			[
				"Who manages our account day to day?",
				"A named contact keeps work moving",
				"A dedicated account manager for every client",
			],
			[
				"What does the monthly report include?",
				"Reports should tie work to leads and revenue",
				"Activities, rankings, traffic, leads, conversions, AI visibility and next month's plan",
			],
			[
				"Can you implement technical fixes, or only recommend them?",
				"Unimplemented audits change nothing",
				"Our Shopify, Magento and WordPress developers implement them",
			],
			[
				"What are the terms, and what will you never do?",
				"Clear terms prevent surprises",
				"6-month minimum; white-hat only; no ranking guarantees",
			],
		],
	},

	tableSeoPlans: {
		eyebrow: "Professional SEO Services",
		title: "Pricing",
		subtitle: [
			[
				"Most US businesses invest between $599 and $5,000 per month for managed professional SEO, with hourly consulting at $100 to $300 and one-time projects from $5,000 to $30,000. Where you land depends on competition, current site health, and goals, which is why we scope every engagement with a free audit before quoting. We don't sell fixed packages because a 50-page local site and a 5,000-SKU store need different work. Read more in our guide on ",
				{ text: "how much does SEO cost", href: "/how-much-does-seo-cost/" },
				".",
			],
		],
		planLabel: "CUSTOM SEO PLANS",
		price: "599",
		period: "Monthly",
		leftTitle: "How We Determine Our SEO Pricing",
		items: [
			{
				icon: "/assets/icons/note-edit-orange.svg",
				title: "Content Marketing Solutions",
				body: "Icecube Digital offers a comprehensive range of content formats, designed to elevate your business with high-quality, SEO-optimized content tailored to any industry.",
			},
			{
				icon: "/assets/icons/grid-icon-orange.svg",
				title: "Website Size Considerations",
				body: "Your website's size significantly influences its SEO strategy, including content planning, management, and on-page optimization.",
			},
			{
				icon: "/assets/icons/support-icon-orange.svg",
				title: "Consultation Services",
				body: "Clients gain access to a team of 20+ digital marketing specialists, regular consultation calls, and ongoing business reviews, backed by detailed ROI reports.",
			},
		],
		rightTitle: "Included in All Plans:",
		features: [
			"AI-Driven Strategy Suggestions",
			"Competitor Analysis and Lead Monitoring",
			"Data-Backed Improvement Ideas",
			"Support from a Team of 20+ Digital Experts",
			"Full-Funnel ROI Tracking",
			"Unified Marketing and Sales Data",
			"Complete SEO (On-Page, Off-Page, and Technical)",
			"Track Phone Calls, Leads, and Revenue",
			"Custom Reports and Insights",
			"Local SEO and Google Business Profile Optimization",
		],
		ctaLabel: "Get My Custom Proposal ↗",
		ctaHref: "popup",
	},

	infoBoxSecondary: {
		eyebrow: "What Influences Your SEO",
		title: "Investment?",
		subtitle: "Your SEO investment depends on multiple factors, including competition, website condition, and business goals.",
		items: [
			{
				title: "Your Industry's Keyword Competitiveness",
				body: "Highly competitive verticals, such as law, finance, and e-commerce, need ongoing work in content, links, and technical SEO. Lower competition means faster visibility gains.",
			},
			{
				title: "Current Website Health and Technical Debt",
				body: "Websites carrying problems from previous SEO campaigns or technical mistakes need more work up front before new efforts pay off.",
			},
			{
				title: "Target Market: Local, National, or Global",
				body: "A business serving one city faces a different kind of competition than one selling nationally or worldwide. The scale affects the number of pages, keywords, and links in the campaign.",
			},
			{
				title: "Content Gap & Quality Requirements",
				body: "When your website lacks content that competitors have built over years, filling those gaps takes time, which is why our content approach starts from keyword research.",
			},
			{
				title: "Ongoing vs. One-Time Engagement Scope",
				body: "Some businesses need a one-time audit and strategy, while others require ongoing SEO management. The level of involvement directly affects the investment.",
			},
		],
	},

	topIconBoxTertiary: {
		eyebrow: "SEO Tools & Technologies Powering",
		title: "Our Strategy",
		subtitles: [
			"We use industry-leading SEO tools and technologies to power data-driven strategies. Our tech stack enables deeper competitor insights, accurate keyword research, and continuous performance optimization to deliver measurable results.",
		],
		contentAlign: "left",
		items: [
			{ icon: "/assets/icons/ai-search.svg", title: "Keyword Research & Market Insights", body: "Semrush, Ahrefs, Google Keyword Planner, Moz" },
			{ icon: "/assets/icons/detection.svg", title: "Technical Auditing", body: "Screaming Frog, Sitebulb, Google Search Console, PageSpeed Insights" },
			{ icon: "/assets/icons/predictive.svg", title: "Rank Tracking and Analytics", body: "Google Analytics 4, Google Search Console, AccuRanker, SE Ranking" },
			{ icon: "/assets/icons/ai-network.svg", title: "Link Building and Outreach", body: "Ahrefs, Pitchbox, Hunter.io, Majestic" },
			{ icon: "/assets/icons/ai-robot.svg", title: "AI-Powered Content & Optimization", body: "Clearscope, MarketMuse, Frase, SurferSEO" },
		],
		footerNote: "This combination of tools and expertise ensures faster execution, better accuracy, and scalable SEO performance.",
	},

	cta: {
		text: "Grow Your Business Online With Professional SEO Services!",
		ctaLabel: "Contact Us Today For a Free Consultation",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	faq: {
		eyebrow: "Professional SEO",
		title: "Services FAQs",
		items: [
			{
				question: "What are professional SEO services, and what do they include?",
				answer: "Professional SEO services are a structured set of continuous processes designed to improve your visibility in search engines. They include a technical audit, on-page optimization, keyword research, link building, content strategy, and reporting.",
			},
			{
				question: "How long does SEO take to show results?",
				answer: "On average, companies working with a professional SEO agency see a significant rankings increase after about three to six months. Traffic increases and more leads appear after around six to twelve months of SEO campaign activity.",
			},
			{
				question: "How much do professional SEO services cost?",
				answer: [
					"The cost depends on the level of competition in your niche and the overall health of your website. Most managed SEO services cost between $599 and $5,000 monthly. A free audit gives you a precise scope before any commitment. You can also explore bundle options on our ",
					{ text: "PPC management", href: "/ppc-management-services/" },
					" page.",
				],
			},
			{
				question: "Is there a minimum contract for SEO?",
				answer: "Yes. Our SEO engagements start with a 6-month minimum term, because most SEO work needs that long to show measurable movement. You receive a full report every month, so you can judge progress throughout.",
			},
			{
				question: "Where is your SEO team located?",
				answer: "Icecube Digital has a US presence and a delivery team in Ahmedabad, India. Your account manager schedules calls in hours that overlap with your working day.",
			},
			{
				question: "Who will manage my account?",
				answer: "Every client has a dedicated account manager who coordinates the SEO specialists, content writers and developers working on your site.",
			},
			{
				question: "Do you use AI to write SEO content?",
				answer: "We use AI tools for research, outlines and analysis. Every page is written or edited, fact-checked and approved by our specialists before it is published.",
			},
			{
				question: "Can your team implement technical SEO fixes on our website?",
				answer: "Yes. Our in-house Shopify, Magento, WordPress and WooCommerce developers can implement fixes directly, or work alongside your own developers.",
			},
			{
				question: "Should I hire an SEO agency or do SEO myself?",
				answer: "Basic SEO, such as writing good titles and publishing useful content, can be handled in-house. Competitive rankings need technical expertise, competitor analysis, link building, and paid tools, which is where a professional SEO agency gives faster and more reliable growth.",
			},
			{
				question: "How do I know if my SEO agency is doing a good job?",
				answer: "A good SEO agency sends monthly reports showing how its work affects rankings, traffic and leads. If reports focus only on impressions and sessions without linking them to outcomes, there may be no clear strategy.",
			},
			{
				question: "What makes Icecube Digital different from other SEO companies?",
				answer: "We have worked in SEO since 2008, we use AI-powered research with strictly white-hat methods, and our in-house developers implement technical recommendations instead of leaving them on a list.",
			},
			{
				question: "Do you offer SEO services for small businesses in the USA?",
				answer: [
					"Yes. We provide scalable SEO for small and medium businesses in the United States. A solid strategy begins with analyzing your competition and budget, and our ",
					{ text: "local SEO services", href: "/local-seo-services/" },
					" cover businesses that serve a specific area.",
				],
			},
			{
				question: "Do you offer white label SEO for agencies?",
				answer: [
					"Yes. Agencies can resell our ",
					{ text: "white label SEO services", href: "/white-label-seo-services/" },
					" under their own brand, with reports branded for their clients.",
				],
			},
			{
				question: "How does AI impact SEO, and how does Icecube Digital prepare for it?",
				answer: "AI-powered search engines answer questions directly, often above the organic results. We prepare by structuring content, schema and entity data so your website is eligible to appear in those answers.",
			},
			{
				question: "Can you guarantee top rankings on Google?",
				answer: "No ethical SEO agency can guarantee #1 rankings. We follow proven, white-hat strategies focused on long-term growth, higher visibility, and measurable business results.",
			},
			{
				question: "Do I need ongoing SEO or is it a one-time effort?",
				answer: "SEO is an ongoing process. Initial optimizations create a strong foundation, but continuous content, optimization, and link building are required to maintain and improve rankings.",
			},
			{
				question: "How do you handle Google algorithm updates?",
				answer: "We monitor all major Google algorithm updates and adjust strategies proactively. Our focus on white-hat SEO, quality content, and technical best practices keeps your website stable through updates.",
			},
			{
				question: "How do I get my business cited in ChatGPT, Perplexity, Gemini, and Google AI Overviews?",
				answer: "You get cited by AI engines through answer-first content, structured data, consistent entity information, third-party brand mentions, and strong reviews. AI systems often choose brands based on signals beyond your own site, so authority across the web matters as much as on-page work.",
			},
			{
				question: "What is the difference between SEO, GEO, and AEO?",
				answer: "SEO ranks your pages in search results, AEO structures content so engines can extract a direct answer, and GEO earns your brand a citation inside AI-generated responses. They overlap and reinforce each other, and a strong SEO foundation is what makes GEO and AEO possible.",
			},
			{
				question: "Does SEO still matter now that AI Overviews answer questions directly?",
				answer: "Yes. SEO matters more, not less, because AI engines pull their answers from the same authoritative, well-structured pages that rank organically.",
			},
			{
				question: "How do you measure SEO success?",
				answer: "SEO success is measured by business outcomes first (leads, sales, revenue, and ROI), then by supporting signals like rankings, organic traffic, conversion rate, and AI-search citation frequency.",
			},
			{
				question: "What does Icecube Digital's SEO reporting include?",
				answer: "Each monthly report covers the activities completed, rankings, organic traffic, leads, conversions, ROI, and AI-search visibility, translated into plain business language with next month's plan.",
			},
		],
	},

	ourClients: ourClientsSection,

	getQuote: true,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default ProfessionalSeoService;
