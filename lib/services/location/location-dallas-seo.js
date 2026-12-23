const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('../index').ServiceData} */
const DallasSeoConsultant = {
	slug: "dallas-seo-consultant",
	pageTitle: "Dallas SEO Services | SEO Company With Hands-On Consultants",
	metaDescription: "Dallas SEO services and consulting from a team that audits, plans and fixes: technical SEO, site migrations and B2B content, measured in leads. Free audit.",

	banner: {
		heading: "Dallas SEO Services and Consulting, From Audit to Fix",
		paragraphs: [
			"Dallas-Fort Worth added 123,557 residents in 2025, more than any U.S. metro except Houston. Growth like that tends to bring more businesses into the same searches. Many Dallas companies don’t need another vague retainer. They need an SEO consultant who can find what’s holding the site back, and a team that fixes it. Icecube Digital’s Dallas SEO services cover both. Our consultants audit and plan, and our in-house developers and writers carry out the plan on WordPress, Shopify, Magento and WooCommerce. Every month you see the leads and revenue the work brings in. Our team is based in Ahmedabad, India, and we have a U.S. address in Sunnyvale, California.",
		],
		ctaLabel: "Get My Free SEO Audit",
		ctaHref: "popup",
		formTitle: "Get a Free Dallas SEO Audit",
		formSubtitle: "Free, with no obligation.",
		formButtonLabel: "Send My Request",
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
		postIds: [56565, 56585, 56582],
		caseStudyCtaLabel: "More Case Studies",
		caseStudyCtaHref: "/case-studies/",
		btnArrow: BTN_ARROW,
	},

	seoAuditForm: {
		eyebrow: "Get Your Free",
		title: "Dallas SEO Audit",
		intro: "Five things we check and report back on:",
		bullets: [
			"Indexing: pages Google can’t find, render or keep in its index",
			"Rankings in reach: searches where you sit on page two, and the leads they could bring",
			"Missing content: the service, industry and comparison pages your buyers look for",
			"Links and mentions: your authority next to the firms that outrank you",
			"AI answers: whether AI search tools name you for the questions buyers ask",
		],
		buttonLabel: "Get My Free Audit",
		image: "/assets/photos/seo-form.png",
		imageAlt: "",
	},

	plainText: {
		eyebrow: "DFW Keeps Growing,",
		title: "Mostly North of Dallas",
		contentAlign: "center",
		paragraphs: [
			"The Dallas-Fort Worth metro now holds 8.48 million people across 11 counties, and most of the growth is in the suburbs. Collin County gained 42,966 residents in 2025, the second-largest gain of any U.S. county. Dallas County lost 2,616 over the same year. Celina grew 24.6%, faster than any other U.S. city of 20,000 or more.",
			"Businesses follow people. Entrepreneurs filed 168,817 new business applications across DFW in 2025, 10.5% more than the year before, in a metro that already had 189,739 establishments. If your customers are moving to Frisco, McKinney and Celina, your search plan has to follow them. That means service areas and pages that reflect where you really work.",
			"Sources: U.S. Census Bureau. Figures checked December 2026.",
		],
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	achievements: achievementsSection,

	leftIconBox: {
		eyebrow: "Our Dallas SEO Services:",
		title: "Consulting, Fixes or Both",
		items: [
			{
				icon: "/assets/icons/user-team.svg",
				title: "SEO Consulting and Roadmaps",
				body: [
					"Already have a marketer or an agency? We review your site, your data and the work done so far. Then we hand over a written plan with priorities, owners and the result each task should affect. Your team can carry it out, or we can. ",
					{ text: "Explore SEO consulting", href: "/hire-seo-experts/" },
				],
			},
			{
				icon: "/assets/icons/code-monitor.svg",
				title: "Technical SEO",
				body: [
					"A technical SEO consultant earns their fee by finding what blocks crawling and indexing: stray noindex tags, redirect chains, slow templates, hidden JavaScript content and broken structured data. Our developers fix the code, then we check in Search Console that Google has picked up each change. ",
					{ text: "Explore technical SEO services", href: "/technical-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/navigate-into.svg",
				title: "Site Migrations and Redesigns",
				body: "Moving to a new platform, domain or design? We record rankings and traffic before launch, map every old URL to its new home and test the staging site. After go-live we watch for crawl errors daily, so years of search history survive the move.",
			},
			{
				icon: "/assets/icons/suitcase.svg",
				title: "B2B Content and On-Page SEO",
				body: [
					"Professional and business services make up 18.8% of DFW jobs, against 14.2% nationally. B2B buyers read before they call, so we build service, industry and comparison pages from your team’s know-how. Success is counted in demo requests, consultations and pipeline. ",
					{ text: "Explore on-page SEO services", href: "/on-page-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/home.svg",
				title: "Local SEO Across DFW",
				body: [
					"For firms that visit customers, we set up Google Business Profile service areas and build pages for the cities you really cover, from Fort Worth to Frisco. Firms with offices get a profile and page for each one. Each month’s report shows the leads local search brings in. ",
					{ text: "Explore local SEO services", href: "/local-seo-services/" },
				],
			},
			{
				icon: "/assets/icons/ai-search.svg",
				title: "AI Search Visibility",
				body: [
					"B2B buyers increasingly ask AI assistants for a vendor shortlist. Each month we test those questions and note which firms make the list. Then we strengthen what the answers draw on: clear service pages, consistent business details and reviews on trusted sites. ",
					{ text: "Explore AI SEO services", href: "/ai-seo-services/" },
				],
			},
		],
	},

	cta: {
		text: "Not sure if you need a Dallas SEO expert, a consultant or a full team? Tell us who you have in-house, and we’ll suggest the lightest option that fits.",
		ctaLabel: "Talk to an SEO Consultant",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	processSteps: {
		eyebrow: "How Our Dallas SEO Consulting Works:",
		title: "Four Steps, Each With a Deliverable",
		columns: 2,
		steps: [
			{
				title: "Audit and Baseline (Month 1)",
				body: "We crawl the site, check your tracking and study the searches your competitors win. You get the audit, a keyword map and a record of the organic leads and revenue you earn today. Anything urgent is fixed straight away.",
			},
			{
				title: "A Plan You Approve",
				body: "Every finding becomes a task with an owner, an effort estimate and the number it should move. You see what comes first and why before the main work starts.",
			},
			{
				title: "Fixes and Pages Go Live (Month 2)",
				body: "Our developers ship the technical fixes, or brief your developers if you prefer. Priority pages are rewritten. You get a change log and a content calendar to sign off on.",
			},
			{
				title: "Report and Next Quarter (Month 3)",
				body: "The first full monthly report covers rankings, traffic, leads, revenue and ROI. Then we agree on next quarter’s plan, based on what moved and what didn’t.",
			},
		],
	},

	checkList: {
		eyebrow: "Why Hire a Team",
		title: "Instead of a Solo SEO Consultant",
		subtitle: [
			"A good independent Dallas SEO consultant can spot problems fast. The trouble starts when fixes need a developer, a writer and an outreach specialist in the same month. With Icecube Digital you get the consultant’s view and the people to act on it.",
			"We suit B2B, professional services, healthcare billing, home services and eCommerce firms that track leads or sales. We’re not the right choice for a business that wants rankings but won’t track what those rankings earn.",
		],
		iconSize: "small",
		benefitsLeft: [
			"An SEO strategist who owns your plan",
			"In-house developers for WordPress, Shopify, Magento and WooCommerce",
			"Writers who turn your team’s knowledge into pages",
			"One account manager as your single contact",
		],
		benefitsRight: [
			"A monthly report on leads, revenue and ROI",
			"Plans from $599 a month, with a six-month minimum",
			"We don’t buy links or use link networks, and we don’t promise rankings",
		],
	},

	imageText: {
		eyebrow: "Case Study: A Healthcare Billing Firm’s",
		title: "Qualified Leads Up 72%",
		image: "/assets/photos/cec-computech-seo-results.png",
		imageAlt: "CEC Computech SEO case study: qualified leads up 72% and organic traffic up 89%",
		paragraphs: [
			"CEC Computech provides dental billing, medical billing and revenue cycle management to dental practices, DSOs, hospitals, behavioral health providers and optometry clinics across the U.S. Like many Dallas firms, it sells to other businesses. Its site had limited visibility for competitive billing terms, and its service pages lacked keyword targeting.",
			"We optimized the key service pages, added a landing page for each type of practice and fixed indexing, speed and structured data. New content covered claim denials, reimbursement and billing by specialty, backed by outreach to healthcare and finance sites. Organic traffic rose 89%, qualified leads 72% and keyword rankings 94%. Across the AI search prompts we track, its appearances rose from 0 to 52.",
		],
		ctaLabel: "Read the full CEC Computech case study",
		ctaHref: "/case-studies/cec-computech/",
		btnArrow: BTN_ARROW,
	},

	ctaSecondary: {
		text: "Want a plan like this for your site? It starts with a free audit and a call with a strategist.",
		ctaLabel: "Get My Free Audit",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	testimonials: {
		eyebrow: "What a Long-Term",
		title: "Partner Says",
		testimonialSlug: "laura-windham",
	},

	faq: {
		eyebrow: "Dallas SEO",
		title: "FAQs",
		items: [
			{
				question: "How much does an SEO consultant cost in Dallas?",
				answer: "It depends on how the work is billed. DesignRush, which ranks Dallas SEO agencies, puts Dallas SEO consulting at $125 to $300 an hour. It also suggests most small and mid-sized Dallas businesses budget $1,500 to $7,500 a month for ongoing SEO. Our monthly plans start at $599, with the scope set after a free audit. Whatever you’re quoted, ask how many hours or deliverables it buys.",
			},
			{
				question: "Should we hire a Dallas SEO consultant or a Dallas SEO company?",
				answer: "Look at who will carry out the advice. A consultant suits a business with its own developers and writers that needs a diagnosis, a plan or a check on an agency. An SEO company suits a business that needs the work done too. Many firms need a bit of both: expert direction first, then help with the parts their team can’t cover. We offer both, from our team in India, under one account manager.",
			},
			{
				question: "Can you give us a second opinion on our current SEO agency?",
				answer: "Yes, and the free audit works well as one. Share read-only access to GA4 and Search Console, plus your agency’s last few reports. We check whether the reports match your data, which fixes went live and what links were built in your name. You get a plain summary of what’s working and what isn’t, with no pressure to switch.",
			},
			{
				question: "We’re redesigning our website. When should SEO get involved?",
				answer: "Before the design is signed off. Most traffic lost in a redesign comes from changed URLs without redirects, deleted pages that used to rank and new templates that hide content. We record current rankings and traffic, map every old URL to a new one and test the staging site. After launch, we watch Search Console daily and fix crawl errors fast.",
			},
			{
				question: "What does a technical SEO consultant check?",
				answer: "Everything between your server and Google’s index. That covers crawling and indexing, robots rules and noindex tags, redirects, speed and Core Web Vitals, JavaScript rendering, canonical tags, structured data and internal links. A good consultant ranks the findings by business impact and tells your developers exactly what to change. Ours can also make the change for you.",
			},
			{
				question: "Do you work with B2B companies that have long sales cycles?",
				answer: "Yes, and we report on them differently. A B2B sale can take months, so counting visits isn’t enough. We track demo requests, quote forms and calls. Where your CRM allows it, we connect call tracking and GA4 key events to it, so you can follow organic leads to closed deals. Content covers each stage of the purchase, from early research to vendor comparisons.",
			},
			{
				question: "How do we rank in Plano, Frisco, McKinney and Fort Worth as well as Dallas?",
				answer: [
					"It depends on how you serve customers. With an office in each city, give each office its own Google Business Profile and page. If you travel to customers, list up to 20 service areas in one profile. Google asks that they stay within roughly two hours’ drive of where you’re based. Avoid near-identical city pages, which Google’s spam policies treat as doorway pages. Our ",
					{ text: "guide to local SEO", href: "/blog/what-is-local-seo-and-how-does-it-work/" },
					" explains how local rankings work.",
				],
			},
			{
				question: "How soon do Dallas SEO services show results?",
				answer: "Rankings usually improve within three to six months, and leads or sales grow steadily from six to twelve. Quick wins come earlier, such as fixing tracking or removing a noindex tag that hid key pages. Hard-fought terms such as “commercial roofing Dallas” take longer. For B2B firms, qualified leads and pipeline usually show progress before closed revenue does.",
			},
			{
				question: "Our organic traffic suddenly dropped. How do you find the cause?",
				answer: "We start with dates. We compare the drop with Google’s Search Status Dashboard, your site’s release history and your Search Console data by page and query. A drop limited to some pages usually points to a technical change, such as a noindex tag, lost redirects or a broken template. A broad, gradual decline that lines up with a core update calls for a content review. Google advises waiting at least a full week after an update finishes before you analyze it.",
			},
			{
				question: "Do we need special schema or an llms.txt file to show up in AI search?",
				answer: "No. Google says, “Structured data isn’t required for generative AI search, and there’s no special schema.org markup you need to add.” It also says Google Search ignores llms.txt files. Schema still helps with some search features, but it isn’t a shortcut into AI answers. What works is the basics done well: crawlable pages, clear answers, accurate business details and a good reputation.",
			},
		],
	},

	ourClients: ourClientsSection,

	getQuote: true,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default DallasSeoConsultant;
