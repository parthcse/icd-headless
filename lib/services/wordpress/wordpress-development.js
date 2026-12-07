const BTN_ARROW = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

import milestoneSection from "../common-section/milestone-section";
import achievementsSection from "../common-section/achievements-section";
import ourClientsSection from "../common-section/our-clients-section";
import ceoCtaSection from "../common-section/ceo-cta-section";

/** @type {import('./index').ServiceData} */
const WordPressDevelopment = {
	slug: "wordpress-development-services",
	pageTitle: "WordPress Development Company in USA | Custom WordPress & AI Solutions",
	metaDescription: "Custom WordPress development services from a WordPress development agency in USA: custom themes, plugins, WooCommerce, migrations and support. Free consultation.",

	banner: {
		heading: "Custom WordPress Development Services for Business Websites",
		paragraphs: [
			"Custom WordPress development means building your site's theme, blocks and features around your business, instead of installing a ready-made theme and adding plugins until it almost fits. Icecube Digital designs and develops custom WordPress websites, WooCommerce stores and enterprise WordPress platforms for businesses in the US, UK, Canada and Australia, and has done so since 2008.",
			"Your website should be your online masterpiece, reflecting your brand's personality and values. That's why our WordPress development services combine creativity and technology to deliver robust WordPress design and web development.",
		],
		checklistItems: [
			"WordPress development services built for global business growth",
			"AI-driven experiences that increase engagement and conversions",
			"Scalable architecture designed for long-term performance",
			"Fast, responsive websites optimized across all devices",
			"Ongoing expert support to improve and scale your website",
		],
		closingParagraph: "Turn your website into a powerful sales channel. Schedule your free consultation today.",
		ctaLabel: "Send me a proposal",
		ctaHref: "popup",
		phoneLabel: "Call Us +91 9106060593",
		phoneHref: "tel:+919106060593",
		formTitle: "Get a Free WordPress Website Audit",
		btnArrow: BTN_ARROW,
	},

	milestone: milestoneSection,

	achievements: achievementsSection,

	portfolio: {
		eyebrow: "WordPress Development",
		title: "Results",
		subtitle: "These projects show what custom WordPress and WooCommerce work delivers when development and SEO are planned together.",
		postIds: [40941, 40927, 40956],
		portfolioCtaLabel: "More Portfolio",
		portfolioCtaHref: "/our-portfolio/",
		btnArrow: BTN_ARROW,
	},

	getQuote: true,

	topIconBox: {
		eyebrow: "WordPress Development Services",
		title: "We Provide",
		subtitles: [
			"We are a WordPress development company offering a full range of WordPress services, from new custom builds to the work that keeps an existing site fast, secure and easy to edit.",
		],
		columns: 3,
		items: [
			{
				icon: "/assets/icons/wordpress.svg",
				title: "Custom WordPress Website Development",
				body: "We build feature-packed, scalable and secure WordPress websites around your content, your sales process and the way your team works. Every build starts from your requirements, not from a theme demo.",
			},
			{
				icon: "/assets/icons/gutenberg-icon.svg",
				title: "Custom Block and Theme Development",
				body: [
					"Our developers build custom themes and Gutenberg blocks with theme.json and Advanced Custom Fields, so your team edits pages with blocks that match your brand instead of fighting a page builder. Need design first? Our ",
					{ text: "WordPress website design company", href: "/wordpress-website-design-company/" },
					" team works from Figma to finished theme.",
				],
			},
			{
				icon: "/assets/icons/app-square.svg",
				title: "WordPress Plugin Development",
				body: "Our team creates custom plugins that add functionality your site needs, from booking and quoting tools to calculators, member areas and API connections, built to WordPress coding standards and kept update-safe.",
			},
			{
				icon: "/assets/icons/woocommerce-dev.svg",
				title: "WooCommerce Development",
				body: [
					"We build WooCommerce stores with custom product types, payment gateways, subscriptions, shipping rules and inventory management, and customize checkout without breaking updates. See our ",
					{ text: "WooCommerce development services", href: "/woocommerce-development-services/" },
					" for store projects.",
				],
			},
			{
				icon: "/assets/icons/workflow.svg",
				title: "WordPress Integrations",
				body: "We connect WordPress with CRMs, ERPs, email marketing platforms, booking systems and payment providers through their APIs, so leads and orders flow into the tools you already use.",
			},
			{
				icon: "/assets/icons/processing.svg",
				title: "WordPress Migration Services",
				body: "We migrate websites from other platforms and builders to WordPress, and between WordPress hosts. Every migration includes URL mapping, 301 redirects, content and media transfer, and post-launch checks of indexing and forms, with minimal downtime.",
			},
			{
				icon: "/assets/icons/brush.svg",
				title: "Website Redesign and Rebuild",
				body: "When an older WordPress site has become slow or hard to edit, we redesign and rebuild it on a clean, block-based theme while keeping the URLs, content and rankings you have earned.",
			},
			{
				icon: "/assets/icons/speed.svg",
				title: "WordPress Performance Optimization",
				body: "We improve Core Web Vitals through image handling, code clean-up, caching, CDN set-up and script loading, and remove plugins that slow the site down.",
			},
			{
				icon: "/assets/icons/multidevice.svg",
				title: "Accessibility and Responsive Development",
				body: "Every site we build is responsive across desktops, tablets and phones, and we build to WCAG accessibility guidelines so more visitors can use your site.",
			},
			{
				icon: "/assets/icons/gear.svg",
				title: "WordPress Maintenance and Support",
				body: [
					"If your business website runs on WordPress, you need regular maintenance. Our ",
					{ text: "WordPress maintenance service", href: "/wordpress-maintenance-service/" },
					" covers backups, security updates, plugin management and uptime monitoring.",
				],
			},
		],
	},

	tableBasic: {
		eyebrow: "Custom WordPress Development vs a",
		title: "Theme Install",
		subtitle: "A theme install gets a site online quickly. Professional WordPress development builds a site you can grow on for years.",
		columns: ["What matters", "Theme install and plugins", "Custom WordPress development"],
		colWidths: ["20%", "40%", "40%"],
		contentAlign: "left",
		rows: [
			["Code", "Theme code written for thousands of sites, plus many plugins", "Only the code your site needs, built to WordPress standards"],
			["Speed", "Often slowed by unused theme features and plugin scripts", "Built for Core Web Vitals from the start"],
			["Editing", "Page builder layouts that break easily", "Custom blocks your team can edit safely"],
			["Security", "Depends on many third-party plugin authors", "Fewer plugins, reviewed code, hardened set-up"],
			["SEO", "Generic structure and markup", "Clean headings, schema and site structure planned in"],
			["Growth", "New features often need workarounds", "New features added without a rebuild"],
			["Ownership", "Licence terms of theme and plugin vendors apply", "You own the custom theme and plugins"],
		],
	},

	imageText: {
		eyebrow: "Enterprise WordPress and WordPress",
		title: "VIP Development",
		image: "/assets/photos/enterprise-wordpress-vip.svg",
		imageAlt: "Enterprise WordPress multisite network with WordPress VIP review and a headless frontend",
		paragraphs: [
			[
				"Large publishers, multi-brand companies and high-traffic sites need more than a standard WordPress set-up. We build and support enterprise WordPress platforms, including multisite networks, headless WordPress with React or Next.js frontends, and sites hosted on WordPress VIP, where code must pass strict review standards. Learn more about our ",
				{ text: "WordPress VIP agency", href: "/wordpress-vip/" },
				" services.",
			],
		],
		ctaLabel: "Talk to an Enterprise WordPress Team",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	imageTextSecondary: {
		eyebrow: "When Custom WordPress Development Is the",
		title: "Right Choice",
		image: "/assets/photos/wordpress-right-choice.svg",
		imageAlt: "Checklist of projects WordPress fits, weighed against other platforms",
		imagePosition: "right",
		blocks: [
			{
				type: "checklist",
				items: [
					"Business and service websites that need lead forms, booking, CRM integration and content your team updates weekly",
					"Content-heavy sites, such as blogs, news, learning and membership sites",
					"WooCommerce stores that need custom product logic or sit alongside a large content site",
					"Multi-site and multilingual brands that manage several sites from one platform",
					"Enterprise sites with strict security, review and uptime requirements",
				],
			},
			{
				text: [
					"WordPress is not always the best fit. A store whose main goal is selling products, with little content, is often better on Shopify, and our ",
					{ text: "Shopify development services", href: "/shopify-development-services/" },
					" team can advise. Very large catalogs with complex B2B rules may suit Magento or Adobe Commerce.",
				],
			},
		],
	},

	processSteps: {
		eyebrow: "Our WordPress Development",
		title: "Process",
		columns: 2,
		subtitle: "Developing a website with WordPress follows a structured process designed to make the final site both functional and visually appealing.",
		steps: [
			{
				title: "Discovery and Planning",
				body: [
					"We learn your objectives, audience, competitors and required features, then map the site structure. ",
					{ bold: "You receive:" },
					" a sitemap, feature list and timeline.",
				],
			},
			{
				title: "Design",
				body: [
					"We design the key page templates around your brand and conversion goals. ",
					{ bold: "You receive:" },
					" wireframes and mock-ups to approve.",
				],
			},
			{
				title: "Development and Customization",
				body: [
					"Our developers build the theme, custom blocks, plugins and integrations on a staging site. ",
					{ bold: "You receive:" },
					" staging access to review progress.",
				],
			},
			{
				title: "Content Integration",
				body: [
					"We add your text, images and media, optimized for search. ",
					{ bold: "You receive:" },
					" a fully populated site ready for testing.",
				],
			},
			{
				title: "Testing and Launch",
				body: [
					"We test responsiveness, browser compatibility, speed, forms and redirects, then launch once you approve. ",
					{ bold: "You receive:" },
					" a live site and a launch checklist.",
				],
			},
			{
				title: "Ongoing Maintenance and Support",
				body: [
					"After launch we keep WordPress core, themes and plugins updated and add new features as you grow. ",
					{ bold: "You receive:" },
					" training and an optional maintenance plan.",
				],
			},
		],
	},

	infoBox: {
		eyebrow: "How We Build WordPress",
		title: "Websites",
		columns: 4,
		items: [
			{
				title: "Custom or child themes",
				body: "Updates never overwrite your customizations.",
			},
			{
				title: "Staging and version control",
				body: "A staging environment and Git for every change before it goes live.",
			},
			{
				title: "Few, well-maintained plugins",
				body: "Chosen from reputable sources and reviewed before install.",
			},
			{
				title: "Speed and delivery",
				body: "Caching, image optimization and a CDN for fast loading on every device.",
			},
			{
				title: "Security hardening",
				body: "Strong admin passwords, two-factor login, limited login attempts, a firewall and malware scanning.",
			},
			{
				title: "Automated backups",
				body: "Off-site backups of your files and database.",
			},
			{
				title: "SEO foundations",
				body: "Clean permalinks, heading structure, schema markup and descriptive image alt text.",
			},
			{
				title: "Tested before launch",
				body: "Accessibility and cross-browser testing on every build.",
			},
		],
	},

	infoBoxSecondary: {
		eyebrow: "Common WordPress",
		title: "Problems We Fix",
		columns: 2,
		contentAlign: "left",
		items: [
			{
				title: "Security Vulnerabilities",
				body: "WordPress's popularity makes it a target for hackers, especially when plugins or themes are out of date. We clean infected sites, close the gaps and put updates, firewalls and malware scanning in place.",
			},
			{
				title: "Plugin Overload",
				body: "Too many plugins slow a site down and cause conflicts. We audit your plugins, remove what you do not need, and replace heavy plugins with lighter custom code where it makes sense.",
			},
			{
				title: "Slow Performance",
				body: "Large images, heavy themes and too many scripts hurt user experience and SEO rankings. We optimize hosting set-up, caching, media and code to bring load times down.",
			},
			{
				title: "Customization Limits",
				body: "Some features and designs cannot be built with themes and page builders alone. Our developers write custom blocks and plugins so your site does exactly what your business needs.",
			},
			{
				title: "Updates That Break the Site",
				body: "Without a staging site and backups, a routine update can take a site offline. We test every update on staging first and keep backups ready to restore.",
			},
		],
	},

	leftIconBox: {
		eyebrow: "AI Features We Add to WordPress",
		title: "Websites",
		subtitle: "We add AI features where they solve a real problem for your visitors or your team, using a trusted plugin or a custom build depending on your needs and budget.",
		items: [
			{
				icon: "/assets/icons/ai-chat.svg",
				title: "AI chatbots",
				body: "Answer FAQs, guide visitors and help with bookings or purchases around the clock.",
			},
			{
				icon: "/assets/icons/smart-search.svg",
				title: "AI-powered site search",
				body: "Autocomplete, typo tolerance and synonym matching.",
			},
			{
				icon: "/assets/icons/user-round.svg",
				title: "Personalized content",
				body: "Changes by location, device, new or returning visitor, or past actions.",
			},
			{
				icon: "/assets/icons/note-edit.svg",
				title: "AI-assisted content and SEO",
				body: "Tools that help your team draft, update and optimize pages faster.",
			},
		],
		footerNote: [
			"For deeper projects, see our ",
			{ text: "AI integration services", href: "/ai-integration-services/" },
			".",
		],
	},

	tableBasicSecondary: {
		eyebrow: "WordPress Development",
		title: "Pricing",
		subtitle: [
			[
				"Every project is a tailored investment based on your business goals, complexity, and growth requirements. Our goal is to provide customized WordPress website services instead of a one-size-fits-all price. For a detailed breakdown, read ",
				{ text: "how much does a WordPress website cost", href: "/how-much-does-a-wordpress-website-cost/" },
				".",
			],
		],
		columns: ["Project Type", "Best For", "Key Features", "Estimated Investment"],
		colWidths: ["25%", "25%", "25%", "25%"],
		boldColumns: [0],
		rows: [
			["Starter Website", "Small businesses, startups", "Pre-built theme, basic customization, essential pages", "$1,000 to $5,000"],
			["Growth Website", "Growing businesses", "Custom design, SEO-ready structure, integrations", "$5,000 to $15,000"],
			["Advanced / Custom Solution", "Enterprises, high-scale projects", "Fully custom development, AI features, scalability", "$15,000+"],
		],
	},

	cta: {
		text: "From Design To Development, We've Got You Covered. Hire a WordPress Development Agency Today!",
		ctaLabel: "Contact Us Today For a Free Consultation",
		ctaHref: "popup",
		btnArrow: BTN_ARROW,
	},

	infoBoxTertiary: {
		eyebrow: "What Influences Your WordPress",
		title: "Development Investment?",
		items: [
			{
				title: "Project Scope and Number of Pages",
				body: "More pages mean more templates to design, build and test, which affects the project investment.",
			},
			{
				title: "Custom Feature Integration",
				body: "Advanced custom features increase the complexity of the development process.",
			},
			{
				title: "Design Complexity and Brand Integration",
				body: "Fully custom designs and branded components take more design and front-end work than adapting an existing layout.",
			},
			{
				title: "Third-Party Integrations (CRM, ERP, APIs)",
				body: "Integrating third-party apps, ERPs, CRMs and APIs demands technical expertise and testing.",
			},
			{
				title: "Ongoing Maintenance and Support Plan",
				body: "Consistent monitoring, regular updates, and ongoing optimization add to the long-term investment, and protect it.",
			},
		],
	},

	leftIconBoxSecondary: {
		eyebrow: "Technologies",
		title: "We Use",
		subtitle:
			"We use modern, proven WordPress technologies to build secure, scalable, and high-performing websites that adapt to evolving business needs. Every technology we use is carefully selected to ensure performance, security, and long-term scalability.",
		items: [
			{
				icon: "/assets/icons/html-code.svg",
				title: "CMS and Framework",
				body: "WordPress Core, block editor (Gutenberg), block themes and theme.json, Headless WordPress.",
			},
			{
				icon: "/assets/icons/shield-check.svg",
				title: "Performance and Security",
				body: "Cloudflare, WP Rocket, Redis, Wordfence.",
			},
			{
				icon: "/assets/icons/setting.svg",
				title: "Development Workflow",
				body: "Git, staging environments, WP-CLI, REST API.",
			},
			{
				icon: "/assets/icons/ai-bulb.svg",
				title: "AI and Automation",
				body: "Intelligent chatbots, personalization engines, analytics and conversion optimization tools.",
			},
			{
				icon: "/assets/icons/edit-board.svg",
				title: "Page Builders and Editors",
				body: "Elementor, Gutenberg, Advanced Custom Fields.",
			},
			{
				icon: "/assets/icons/shopping.svg",
				title: "eCommerce",
				body: "WooCommerce, Stripe, PayPal integrations.",
			},
		],
	},

	checkList: {
		eyebrow: "Industries",
		title: "We Serve",
		subtitle: [],
		columns: 4,
		iconSize: "small",
		benefits: [
			"Medical & healthcare",
			"Real estate",
			"Tours and Travels",
			"Jewelry stores",
			"Education & Finance",
			"Automotive",
			"Furniture",
			"Hotel/Restaurant",
			"Sports & Fitness",
			"Fashion",
			"HVAC",
			"Cleaning Company",
			"Electrician",
			"Plumber",
			"Food & Beverage",
			"Legal",
			"Firearm",
			"Dentist",
			"Photography",
			"Garage Door Repair",
			"Moving Company",
			"Restoration",
			"Roofing",
			"Funeral Home",
			"PPE",
			"Computer Repair",
			"Salon/Hair and Beauty",
			"Painting",
			"Cannabis",
			"Manufacturing",
		],
	},

	topIconBoxSecondary: {
		eyebrow: "Why Choose Icecube Digital for",
		title: "WordPress Development",
		columns: 3,
		items: [
			{
				icon: "/assets/icons/code-monitor.svg",
				title: "Custom builds, not theme installs",
				body: "Every site is built around your goals, with code you own.",
			},
			{
				icon: "/assets/icons/seo-monitor.svg",
				title: "SEO and development in one team",
				body: [
					"Our WordPress SEO specialists plan structure and speed from day one, and our ",
					{ text: "WordPress SEO services", href: "/wordpress-seo-service/" },
					" continue after launch.",
				],
			},
			{
				icon: "/assets/icons/speed.svg",
				title: "Faster load speeds and better Core Web Vitals",
				body: "We optimize images, code, caching and script loading at every level.",
			},
			{
				icon: "/assets/icons/layers.svg",
				title: "Scalable code that grows with you",
				body: "Modular themes and well-managed plugins mean new features do not slow the site down.",
			},
			{
				icon: "/assets/icons/hand-support.svg",
				title: "Long-term support",
				body: "Monitoring, updates and new features through a maintenance plan, with a project manager who knows your site.",
			},
			{
				icon: "/assets/icons/award-badge.svg",
				title: "Experience since 2008",
				body: "WordPress websites for businesses across the US, UK, Canada and Australia.",
			},
		],
	},

	faq: {
		eyebrow: "WordPress Development",
		title: "FAQs",
		items: [
			{
				question: "How much does a custom WordPress website cost?",
				answer: "Most projects fall between $1,000 and $5,000 for a starter site, $5,000 to $15,000 for a growth site with custom design and integrations, and $15,000+ for fully custom or enterprise builds. We give a fixed quote once we understand your scope.",
			},
			{
				question: "What is the typical timeframe for creating a WordPress website?",
				answer: "The duration varies from a few weeks to a few months, depending on the customization and complexity required to achieve your business goals.",
			},
			{
				question: "Is it better to use a page builder or custom blocks?",
				answer: "Page builders are quick for simple sites but add weight and can break layouts when edited. Custom blocks load faster and keep your design consistent, so we recommend them for business sites your team will edit often.",
			},
			{
				question: "Will I own my WordPress website and its code?",
				answer: "Yes. You own the domain, content, custom theme and custom plugins. Premium plugins remain under their vendors' licences, which we set up in your name.",
			},
			{
				question: "Do you provide hosting for WordPress websites?",
				answer: "We recommend and set up hosting that suits your traffic, security and budget, and we can manage the server set-up, caching and backups for you.",
			},
			{
				question: "Can you move my website from another website builder to WordPress?",
				answer: "Yes. We migrate content, media, products and SEO settings from other platforms, map every old URL to its new address with 301 redirects, and check indexing after launch.",
			},
			{
				question: "Should I choose WooCommerce or Shopify for my online store?",
				answer: "WooCommerce suits businesses that want full control and a store inside a content-rich WordPress site. Shopify suits businesses that want a hosted platform with less maintenance. We build on both and will recommend the one that fits your catalog, budget and team.",
			},
			{
				question: "How will I stay informed about the progress of my project?",
				answer: "We provide daily or weekly project updates through email, calls, or project management tools to keep you updated on your project's progress.",
			},
			{
				question: "Will I receive training on how to manage my WordPress website?",
				answer: "Certainly. We provide training and guidance so you can update content and images on your own.",
			},
			{
				question: "Can WordPress be used for building an eCommerce website?",
				answer: "Yes. WooCommerce turns any WordPress website into an eCommerce store, whether you are starting from scratch or adding a shop to an existing site.",
			},
			{
				question: "What sets Icecube Digital apart from other WordPress development companies?",
				answer: "We have built WordPress websites since 2008, our developers and SEO specialists work as one team, and every build is custom, fast and easy for your team to edit.",
			},
			{
				question: "What is responsive WordPress website development?",
				answer: "Responsive development builds pages that work well across desktops, tablets, and mobile devices. All WordPress websites we build are responsive.",
			},
			{
				question: "Do you sign a non-disclosure agreement (NDA) to maintain privacy?",
				answer: "Yes. We take data privacy seriously and will sign an NDA and confidentiality agreement before receiving project details.",
			},
			{
				question: "Who will be my point of contact during the project?",
				answer: "Your WordPress project manager is your main point of contact and keeps you informed through email, phone, Slack, Microsoft Teams, Zoom or project management tools like Trello.",
			},
			{
				question: "How can AI improve my WordPress website?",
				answer: "AI can answer visitor questions through a chatbot, improve on-site search, personalize content for returning visitors, and help your team write and update pages faster. We recommend only the AI features that solve a clear problem on your site.",
			},
			{
				question: "How do you ensure the security of my WordPress website?",
				answer: "We keep WordPress core, themes, and plugins updated, enforce strong passwords and two-factor authentication, use a firewall and malware scanning, and run automated backups so the site can be restored quickly.",
			},
			{
				question: "Do you offer white label WordPress development for agencies?",
				answer: [
					"Yes. Agencies can deliver client sites under their own brand through our ",
					{ text: "white label WordPress development", href: "/white-label-wordpress-development/" },
					" service.",
				],
			},
		],
	},

	ourClients: ourClientsSection,

	weServe: true,

	ceoCta: ceoCtaSection,
};

export default WordPressDevelopment;
