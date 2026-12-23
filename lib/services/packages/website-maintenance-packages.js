const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('../index').ServiceData} */
const WebsiteMaintenancePackages = {
	slug: "website-maintenance-packages",
	pageTitle: "Website Maintenance Packages & Monthly Plans | Icecube Digital",
	metaDescription:
		"Compare website maintenance packages from $249/month with developer hours, backups, security and response times stated. Get a free website check.",

	banner: {
		heading: "Website Maintenance Packages for US Businesses",
		paragraphs: [
			"Icecube Digital's website maintenance packages start at $249 a month. Each plan states your developer hours, how fast we respond when the site goes down and how long we keep your backups, so you know what you are paying for before you sign.",
			"We maintain business websites and online stores on WordPress, WooCommerce, Magento and custom platforms, whether or not we built them. We have been building and supporting websites since 2008.",
		],
		checklistItems: [
			"Updates tested on a staging copy before they reach your live site",
			"Daily backups stored away from your hosting server",
			"Malware scanning and cleanup included on every plan",
			"Month to month, with one month's notice to cancel",
		],
		ctaLabel: "Compare Plans",
		ctaHref: "#maintenance-plans",
		formTitle: "Get a Free Website Maintenance Check",
		formButtonLabel: "Get My Free Check",
		btnArrow: BTN_ARROW,
	},

	milestone: milestoneSection,

	caseStudy: {
		eyebrow: "Our",
		title: "Case Studies",
		subtitle: [
			"Maintenance in practice: we rebuilt six Stomper Gloves websites on WordPress and WooCommerce, and now handle their site and plugin updates under a maintenance agreement.",
		],
		postIds: [56524, 56598, 56600],
		caseStudyCtaLabel: "More Case Studies",
		caseStudyCtaHref: "/case-studies/",
		btnArrow: BTN_ARROW,
	},

	getQuote: true,

	tablePackages: {
		sectionId: "maintenance-plans",
		eyebrow: "Website Maintenance Plans and",
		title: "Monthly Pricing",
		subtitle:
			"Choose by what your website does for your business. A ten-page company site and a store taking orders all day carry different risks, so they should not cost the same to look after. Prices are per website, in US dollars.",
		plans: [
			{
				name: "Essential",
				price: { amount: "$249", unit: "/ month", label: "Company and brochure sites up to about 20 pages" },
				ctaLabel: "Start With Essential",
				ctaHref: "popup",
				features: [
					"10 developer hours a month",
					"Small content edits",
					"Weekly tested updates",
					"30-day backup retention",
					"Malware scanning and cleanup",
					"Critical response within 8 hours, 24/7",
				],
			},
			{
				name: "Business",
				featured: true,
				price: { amount: "$379", unit: "/ month", label: "Sites that bring in leads from search, ads or referrals" },
				ctaLabel: "Start With Business",
				ctaHref: "popup",
				features: [
					"Everything in Essential",
					"15 developer hours a month",
					"60-day backup retention",
					"Weekly lead form test",
					"Monthly Search Console check",
					"Critical response within 4 hours, 24/7",
				],
			},
			{
				name: "eCommerce",
				price: { amount: "$499", unit: "/ month", label: "WooCommerce and other self-hosted online stores" },
				ctaLabel: "Start With eCommerce",
				ctaHref: "popup",
				features: [
					"Everything in Business",
					"20 developer hours a month",
					"Database backup every 6 hours",
					"90-day backup retention",
					"Checkout test after every update",
					"Critical response within 1 hour, 24/7",
				],
			},
			{
				name: "Enterprise",
				price: { amount: "Custom", unit: "quote", label: "Magento, Laravel, high-traffic and multi-site setups" },
				ctaLabel: "Request a Quote",
				ctaHref: "popup",
				features: [
					"Developer hours agreed in advance",
					"Response times written into an SLA",
					"Release process set up with your IT team",
					"One plan across several sites",
					"Account manager",
					"Critical response within 1 hour, 24/7",
				],
			},
		],
		note: [
			"Running a Shopify store? Shopify handles hosting and server security, so your store needs a different scope. Those plans are listed under ",
			{ text: "Shopify maintenance services", href: "/shopify-maintenance-services/" },
			".",
		],
		btnArrow: BTN_ARROW,
	},

	tableBasic: {
		eyebrow: "Compare What Each",
		title: "Package Includes",
		columns: ["What you get", "Essential", "Business", "eCommerce"],
		rows: [
			["Developer hours per month", "10", "15", "20"],
			["Small content edits", "Included", "Included", "Included"],
			["Small edit turnaround", "Next business day", "Next business day", "Next business day"],
			["CMS, theme and plugin updates", "Weekly", "Weekly", "Twice a week"],
			["Security patches", "Within 24 to 48 hours", "Within 24 to 48 hours", "Within 24 to 48 hours"],
			["File backups", "Daily", "Daily", "Daily"],
			["Database backups", "Daily", "Daily", "Every 6 hours"],
			["Backups kept for", "30 days", "60 days", "90 days"],
			["Test restore of a backup", "Quarterly", "Quarterly", "Monthly"],
			["Uptime monitoring", "24/7", "24/7", "24/7"],
			["Malware scanning and cleanup", "Included", "Included", "Included"],
			["Critical issue response", "8 hours", "4 hours", "1 hour"],
			["Contact form test", "Monthly", "Weekly", "Weekly"],
			["Checkout and payment test", "Not applicable", "Not applicable", "After every update"],
			["Speed and Core Web Vitals review", "Homepage, monthly", "Top 5 pages, monthly", "Home, category, product, cart and checkout, monthly"],
			["Search Console check", "Quarterly", "Monthly", "Monthly"],
			["Written report", "Monthly", "Monthly", "Monthly"],
			["Review call", "On request", "Quarterly", "Monthly"],
			["Named contact by email and WhatsApp", "Yes", "Yes", "Yes"],
		],
		note: "Critical issues are covered day and night, including weekends and US public holidays.",
		ctaLabel: "Not Sure Which Plan Fits? Get a Free Website Check",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	tableBasicSecondary: {
		eyebrow: "Annual Plans and",
		title: "Pay-As-You-Go Support",
		subtitle:
			"A fixed monthly fee does not suit every business. You can pay yearly for a lower total, or buy developer time only when you need it.",
		columns: ["Plan type", "Monthly plan", "Annual plan", "Hour block"],
		rows: [
			["Price", "From $249 a month", "From $2,490 a year", "$235 for 10 hours"],
			["Saving", "None", "Two months free", "About 6% off the hourly rate"],
			["Commitment", "One month's notice", "12 months", "None. Valid for 6 months"],
			["Updates, backups and monitoring", "Included", "Included", "Not included"],
			["Works well for", "Starting out", "Teams that budget yearly", "Occasional fixes"],
		],
		note: "If you end an annual plan early, we bill the months used at the monthly price and refund the balance. A single hour of development is $25.",
	},

	topIconBox: {
		eyebrow: "What Counts as an Edit,",
		title: "an Hour or an Emergency",
		subtitle: "Three terms decide how much you get from any monthly website maintenance plan. Here is what we mean by them, and the same wording goes into your agreement.",
		columns: 3,
		items: [
			{
				icon: "/assets/icons/note-edit.svg",
				title: "Small content edit",
				body: "A change to something already on the page, such as text, a price, a phone number, a photo, a banner or a PDF. If it takes under 15 minutes, it does not use your developer hours. Send as many as you need. We work through them one at a time, in your order of priority.",
			},
			{
				icon: "/assets/icons/code-monitor.svg",
				title: "Developer hour",
				body: "Work that needs a developer, such as a new landing page, an extra form field, a layout fix or a CRM connection. You get an estimate first, and we start once you approve it. Unused hours carry over to the next month and expire after that.",
			},
			{
				icon: "/assets/icons/hand-support.svg",
				title: "Critical issue",
				body: "Your site is down or hacked, checkout cannot take payments, or your forms have stopped sending. Response time runs from your message or our monitoring alert until an engineer is working on it. The repair itself can take 20 minutes for a faulty plugin or a full day for a compromised server.",
			},
		],
	},

	tableBasicTertiary: {
		eyebrow: "What a Month on the",
		title: "Business Plan Can Look Like",
		columns: ["Request (illustration)", "Time used"],
		contentAlign: "left",
		rows: [
			["New campaign landing page using your existing design", "5 hours"],
			["New field on your quote form, connected to your CRM", "2 hours"],
			["Image compression and homepage slider replacement", "1.5 hours"],
			["Eight price and photo changes", "Small edits, not counted"],
			["Total", "8.5 of 15 hours, 6.5 carried forward"],
		],
	},

	leftIconBox: {
		eyebrow: "Website Maintenance",
		title: "Services We Provide",
		subtitle: [
			"Our website support and maintenance work is matched to the platform your site runs on, because each one breaks in its own way.",
		],
		items: [
			{
				icon: "/assets/icons/wordpress.svg",
				title: "WordPress website maintenance packages",
				body: [
					"WordPress core, themes and plugins come from different developers, so every update needs testing. Dedicated ",
					{ text: "WordPress maintenance services", href: "/wordpress-maintenance-service/" },
					" cover updates, backups, security hardening, database cleanup and troubleshooting.",
				],
			},
			{
				icon: "/assets/icons/ai-cart.svg",
				title: "eCommerce website maintenance services",
				body: [
					"A store has to work all the way through to payment. After updates we test product pages, cart, checkout and payment, and back up the order database more often. New store features are handled through ",
					{ text: "WooCommerce development services", href: "/woocommerce-development-services/" },
					".",
				],
			},
			{
				icon: "/assets/icons/magento.svg",
				title: "Magento maintenance and support",
				body: [
					"Magento stores need planned patching, extension compatibility checks and performance work across large catalogs. Scope for ",
					{ text: "Magento maintenance services", href: "/magento-maintenance-services/" },
					" is set to your store, and the work usually sits under the Enterprise plan.",
				],
			},
			{
				icon: "/assets/icons/shopify.svg",
				title: "Shopify and Webflow maintenance",
				body: [
					"Hosted platforms still need theme, app and integration care. Webflow sites are covered by separate ",
					{ text: "Webflow maintenance services", href: "/webflow-maintenance-services/" },
					" with their own hourly tiers.",
				],
			},
			{
				icon: "/assets/icons/ai-enterprise.svg",
				title: "Enterprise and WordPress VIP support",
				body: [
					"High-traffic publishers and enterprise teams need stricter code review and release control, which is the focus of ",
					{ text: "WordPress VIP support and maintenance", href: "/wordpress-vip-support-and-maintenance/" },
					".",
				],
			},
			{
				icon: "/assets/icons/ai-code.svg",
				title: "Custom and Laravel websites",
				body: "Custom builds have fewer updates but need someone who can read the code. We review the codebase first, then agree the scope, release steps and hours.",
			},
		],
	},

	processSteps: {
		eyebrow: "Our",
		title: "Maintenance Schedule",
		subtitle: [
			"Good maintenance is mostly invisible. This is when the work happens. Business and eCommerce plans run some checks more often, as shown in the comparison table.",
		],
		columns: 2,
		steps: [
			{
				title: "Every day",
				body: "Your files and database are copied to storage outside your hosting account, so a suspended or hacked account does not take the backup with it. Malware scans and uptime checks run around the clock.",
			},
			{
				title: "Every week",
				body: "Updates go to a staging copy first. We check key pages on phone and desktop, then update the live site. Urgent security patches do not wait for the weekly round.",
			},
			{
				title: "Every month",
				body: "We test your forms and confirm the email arrives, because a form can show \"Thank you\" while your sales team receives nothing. We review loading speed, fix broken links, check domain, SSL and license expiry dates, and send your report.",
			},
			{
				title: "Every quarter",
				body: "We restore a backup on a test server to prove it works, and remove old user logins and unused plugins.",
			},
		],
	},

	topIconBoxSecondary: {
		eyebrow: "Why Regular",
		title: "Website Maintenance Matters",
		columns: 3,
		items: [
			{
				icon: "/assets/icons/shield-check.svg",
				title: "Security gaps open between updates",
				body: "A 2026 industry report on WordPress security counted 11,334 new vulnerabilities in 2025, and 91% of them were in plugins. A site nobody updates collects those risks month after month.",
			},
			{
				icon: "/assets/icons/minicart.svg",
				title: "Broken forms and checkouts lose money quietly",
				body: "A failed payment step or a silent contact form may not show up until a customer tells you. If you pay for ads, you keep paying for clicks while the page is broken.",
			},
			{
				icon: "/assets/icons/speed.svg",
				title: "Slow pages and errors hurt search visibility",
				body: [
					"Speed, broken links and crawl errors affect how visitors and search engines experience your site. Maintenance catches the everyday problems. Deeper ranking issues call for ",
					{ text: "technical SEO services", href: "/technical-seo-services/" },
					", which go further than a care plan.",
				],
			},
		],
	},

	processStepsSecondary: {
		eyebrow: "How We Take Over",
		title: "Your Website",
		subtitle: [
			"Most businesses come to us with a site someone else built. You do not need your old developer's help if you have access to your hosting account and admin panel.",
		],
		columns: 2,
		steps: [
			{
				title: "Free website check",
				body: "Send us your address. You receive: within two business days, a written report on pending updates, security gaps, backups and speed, plus the plan we suggest.",
			},
			{
				title: "Access and first backup",
				body: "We sign an NDA, store your logins in an encrypted password manager and take a full backup before changing anything. You receive: confirmation of the backup.",
			},
			{
				title: "Cleanup and setup",
				body: "We list every plugin, license and user account, set up staging and clear pending updates. You receive: a record of what we found and changed.",
			},
			{
				title: "Regular maintenance",
				body: "Monitoring goes live and your weekly cycle starts. You receive: your first report at the end of the month.",
			},
		],
		ctaLabel: "Get Your Free Website Check",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	tableBasicQuaternary: {
		eyebrow: "How Much Does Website Maintenance",
		title: "Cost in the US?",
		subtitle: [
			"Published US plans we reviewed in December 2026 start at about $40 a month for basic updates and backups, and reach several hundred dollars or more once developer time and store support are included. Our plans run from $249 to $499 a month, with Enterprise quoted to scope. When you compare website maintenance pricing, check what these seven factors add or leave out.",
		],
		columns: ["Cost factor", "Why it changes the price"],
		contentAlign: "left",
		rows: [
			["Platform", "WordPress needs frequent updates. A custom build needs someone who can read its code."],
			["Plugins and integrations", "Each gateway, CRM or shipping tool can change and break something on your side."],
			["Online selling", "Stores need checkout testing and more frequent order backups."],
			["How often you change things", "Frequent launches make developer hours the largest part of the bill."],
			["Response time", "Round-the-clock cover costs more, and is worth it if orders arrive overnight."],
			["Current condition", "Old PHP versions or months of skipped updates are quoted as a one-time cleanup."],
			["Who does the work", "A freelancer can suit a small, static site. A team gives you cover when one person is away."],
		],
	},

	checkList: {
		eyebrow: "What You Pay",
		title: "for Separately",
		iconSize: "small",
		benefitsLeft: [
			[{ bold: "Hosting, domain and SSL:" }, " billed by your providers, with accounts in your name. We track the renewal dates."],
			[{ bold: "Paid plugins and themes:" }, " licensed in your name."],
			[{ bold: "Extra development:" }, " $25 an hour, only after you approve the estimate."],
		],
		benefitsRight: [
			[
				{ bold: "Redesigns and large features:" },
				" quoted as projects. Larger builds fall under ",
				{ text: "custom WordPress development", href: "/wordpress-development-services/" },
				".",
			],
			[{ bold: "Content writing, SEO campaigns and ads:" }, " separate services."],
			[{ bold: "Sites already hacked when you arrive:" }, " a one-time cleanup quote. After you join a plan, cleanup is included."],
		],
	},

	tableBasicQuinary: {
		eyebrow: "Which Website Maintenance",
		title: "Package Is Right for You?",
		columns: ["Your website", "Start with", "Reason"],
		contentAlign: "left",
		boldColumns: [0, 1],
		rows: [
			["Company site that changes a few times a year", "Essential", "Updates, backups and security matter more than developer time"],
			["Service business, manufacturer or clinic getting regular leads", "Business", "Weekly form testing protects your enquiries"],
			["Site receiving paid ad traffic", "Business", "A broken landing page wastes ad spend"],
			["WooCommerce store", "eCommerce", "Checkout is tested after every update"],
			["Magento store, Laravel portal or group of sites", "Enterprise", "The work varies too much for a fixed price"],
			["Plain HTML site with no planned changes", "Hour block", "You probably do not need a monthly plan"],
		],
	},

	leftIconBoxSecondary: {
		eyebrow: "Why Choose Icecube Digital as Your",
		title: "Website Maintenance Company",
		items: [
			{
				icon: "/assets/icons/award-badge.svg",
				title: "Experience you can check",
				body: "Websites since 2008, WordPress work since 2012, and public client ratings you can read for yourself.",
			},
			{
				icon: "/assets/icons/layers.svg",
				title: "Development and SEO under one roof",
				body: "The people maintaining your site can also build new features and fix search problems, so you are not passing tickets between vendors.",
			},
			{
				icon: "/assets/icons/lock.svg",
				title: "Your accounts stay yours",
				body: "If you leave, you take your logins, backups and site documentation with you, and we remove our access.",
			},
			{
				icon: "/assets/icons/hand-shake.svg",
				title: "Agency partnership available",
				body: [
					"Agencies can offer these services under their own brand through ",
					{ text: "white label WordPress maintenance", href: "/white-label-wordpress-maintenance-services/" },
					".",
				],
			},
		],
	},

	achievements: achievementsSection,

	testimonials: {
		eyebrow: "Hear What Our",
		title: "Clients Have to Say!",
		testimonialSlug: "laura-degraff",
	},

	cta: {
		text: "Find Out What Shape Your Website Is In",
		subtitle:
			"Send us your website address. Within two business days you will have a written report on pending updates, security gaps, backups and loading speed, with the plan we would suggest. If you do not need a monthly plan, we will tell you. The check is free.",
		ctaLabel: "Get My Free Website Check",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	faq: {
		eyebrow: "Website Maintenance",
		title: "FAQs",
		items: [
			{
				question: "Can you maintain a website that another agency built?",
				answer: "Yes. We start with the free check and a full backup, then document the setup before changing anything. If we find pirated themes or software too old to update safely, we tell you and quote the fix separately.",
			},
			{
				question: "Is maintenance the same as web hosting?",
				answer: "No. A host keeps the server running, and some also back up your site, often inside the same account. Plugin updates, broken forms, checkout errors and content changes are normally left to you.",
			},
			{
				question: "My site rarely changes. Is a plan still worth it?",
				answer: "If it runs on WordPress or another CMS, usually yes, because the software underneath keeps changing even when your content does not. Essential is enough for most of these sites.",
			},
			{
				question: "What happens if an update breaks something?",
				answer: "Most problems appear on the staging copy, before visitors see them. If one reaches the live site, we restore the latest good backup and trace the cause on staging.",
			},
			{
				question: "Our site has already been hacked. Where do we start?",
				answer: "Contact us and leave the existing files in place. We clean the site as a one-time job, close the gap the attacker used and then move you to a plan.",
			},
			{
				question: "Can we switch plans later?",
				answer: "Upgrade at any time and pay the difference for the rest of the month. A downgrade takes effect from your next billing month.",
			},
			{
				question: "Do you offer discounts for more than one website?",
				answer: "Each package covers one site. Three or more sites qualify for a volume discount, and larger groups can move to one Enterprise plan.",
			},
			{
				question: "Will a maintenance plan improve our Google rankings?",
				answer: "Not on its own. It removes problems that can hold a site back, such as downtime, slow pages and crawl errors. Growing rankings takes SEO work on content, structure and links.",
			},
			{
				question: "What do you need from us to get started?",
				answer: "Your website address for the free check. After you sign up, we need admin access to the site and access to hosting, shared securely.",
			},
		],
	},

	ourClients: ourClientsSection,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default WebsiteMaintenancePackages;
