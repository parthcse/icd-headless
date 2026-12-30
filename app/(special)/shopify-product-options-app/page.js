import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import YoastSchema from "@/components/common/YoastSchema";
import PageSchema from "@/components/common/PageSchema";
import { canonicalUrl, getYoastMetadataByUri } from "@/lib/seo";
import { ORGANIZATION_ID } from "@/lib/site-schema";

import SpecialHero from "@/components/special/SpecialHero";
import TrustStrip from "@/components/special/TrustStrip";
import StatTiles from "@/components/special/StatTiles";
import StackCard from "@/components/special/StackCard";
import MediaRows from "@/components/special/MediaRows";
import FeatureCards from "@/components/special/FeatureCards";
import TopicCards from "@/components/special/TopicCards";
import PlanTable from "@/components/special/PlanTable";
import FaqAccordion from "@/components/special/FaqAccordion";
import CtaBand from "@/components/special/CtaBand";
import ContactSection from "@/components/special/ContactSection";
import TrackButtonClicks from "@/components/special/TrackButtonClicks";

const URI = "/shopify-product-options-app/";
const TITLE = "Shopify Product Options App | SizeCraft by Icecube Digital";
const DESCRIPTION =
  "Add custom product options and made-to-measure sizes to your Shopify store with SizeCraft. Conditional logic, swatches, saved order details and a free plan.";
const H1 = "Shopify Product Options App for Custom and Made-to-Measure Products";

const APP_STORE_URL = "https://apps.shopify.com/product-configurator-6";
const GUIDE_URL = "https://sizecraft.icecubedev.com/guide";
const SETUP_URL = "https://sizecraft.icecubedev.com/guide/setup";
const INSTALL = { label: "Install SizeCraft", href: APP_STORE_URL };

const shot = (name, width, height, alt) => ({ src: `/assets/sizecraft/${name}.webp`, width, height, alt });

export async function generateMetadata() {
  const yoast = await getYoastMetadataByUri(URI);
  if (yoast) return yoast;
  const url = canonicalUrl(URI);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: { title: TITLE, description: DESCRIPTION, url, type: "website" },
  };
}

// No rating or review markup while the app has no reviews.
const APP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${canonicalUrl(URI)}#software`,
  name: "SizeCraft Product Options",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: DESCRIPTION,
  url: canonicalUrl(URI),
  installUrl: APP_STORE_URL,
  offers: { "@type": "Offer", name: "Free plan", price: 0, priceCurrency: "USD", url: APP_STORE_URL },
  publisher: { "@id": ORGANIZATION_ID },
};

const TILES = [
  { value: "Free", label: "Unlimited option sets and products" },
  { value: "No code edits", label: "Adds to Online Store 2.0 themes as an app block" },
  { value: "Variant friendly", label: "Works alongside your Shopify variants" },
  { value: "Order ready", label: "Choices show in cart, checkout and orders" },
];

const STEPS = [
  { title: "Create an option set", body: "Pick a template for made-to-measure items, jewelry, gifts, clothing or food, or build your own." },
  { title: "Choose your products", body: "Assign the set to specific products on the Free plan. Paid plans can also assign it to all products or by tag, collection, type or vendor." },
  { title: "Add the block to your theme", body: "Turn on the app embed and add the Product options block in the theme editor, above your buy buttons." },
  { title: "Test it as a shopper", body: "Make a selection, check the price and add the product to your cart." },
  { title: "Fulfill with confidence", body: "Open the order and see what the customer asked for before you cut, print or pack." },
];

const OPTION_TYPES = [
  { icon: "/assets/icons/note-edit.svg", title: "Text and numbers", body: "Collect names, messages, monograms and measurements. Set character limits, minimum and maximum values and units." },
  { icon: "/assets/icons/workflow.svg", title: "Swatches and choice cards", body: "Offer color swatches, button cards, picture cards, dropdowns, radio buttons and checkboxes so shoppers can see what they are picking." },
  { icon: "/assets/icons/layers.svg", title: "File uploads", body: "Let customers attach artwork, photos or PDFs up to 20 MB. Files are saved to your store and linked on the order. Available on Pro, with up to 10 files per upload on Advanced." },
  { icon: "/assets/icons/timer.svg", title: "Dates and contact details", body: "Ask for a delivery or event date with lead times and closed days, or collect a phone number or email. Available on Pro." },
  { icon: "/assets/icons/ai-cart.svg", title: "Product add-ons", body: "Sell gift boxes, spare parts or accessories next to the main item, each with its own price, SKU and stock. Available on Advanced." },
  { icon: "/assets/icons/comment.svg", title: "Live text preview", body: "Show the customer’s text on the product picture as they type, in the position, size and color you set. Available on Advanced." },
];

const PRICING_METHODS = [
  {
    title: "Width and height price table",
    paragraphs: [ "Upload your own price grid as a CSV file. The customer enters a width and height in millimeters, centimeters or inches, and SizeCraft finds the matching price. A size that falls between two columns or rows uses the next size up, and sizes outside your table are not accepted. Available on Pro."],
    image: shot("sizecraft-width-height-pricing", 936, 630, "Width and height price table for made-to-measure products in Shopify"),
  },
  {
    title: "Fabric calculator for curtains, blinds and cushions",
    paragraphs: [ "Set your fabric price, roll width, fullness, pattern repeat, hem, making charge and delivery. The shopper enters the width and drop, picks a heading and lining, and sees a price for that window. Templates cover curtains, Roman blinds and cushions. Shoppers can enter sizes in centimeters or inches, while you price the fabric by the meter. Included on every plan, including Free."],
    reverse: true,
    image: { ...shot("sizecraft-curtain-calculator", 388, 454, "Curtain fabric calculator showing a price for a custom window size"), className: "mx-auto max-w-[340px]" },
  },
];

const SMART_FORMS = {
  eyebrow: "Smart forms",
  title: "Conditional logic keeps the page short.",
  paragraphs: [
    "Show the thread color only after a shopper adds embroidery. Ask for a lining type only when lining is selected. Hidden options are not required, added to the order or charged.",
    "Rules can check whether an answer matches, differs, is filled in or is above or below a number, and you can combine several. Conditional logic is included on the Free plan. Paid plans can also show options by Shopify variant (Pro) or for tagged, logged-in customers such as wholesale buyers (Advanced).",
  ],
  image: shot("sizecraft-conditional-logic", 900, 430, "Conditional logic rules for Shopify product options"),
};

const TOPICS = [
  {
    eyebrow: "Pricing options",
    title: "Charge for the extras you make.",
    paragraphs: [
      "On Pro and Advanced, add a fixed amount or a percentage to any choice, such as an engraving fee, a premium finish or rush production. The price updates on the product page and carries through to checkout, where it counts toward the order total, discounts and taxes.",
    ],
  },
  {
    eyebrow: "After the sale",
    title: "Every detail stays with the order.",
    paragraphs: [
      "Choices appear in the cart, at checkout, on the order status page and in your Shopify admin. Order emails and packing slips include them in the item name, so your workshop is not chasing customers for missing details.",
      "Advanced also lets shoppers edit their choices from the cart and gives you reports on option orders, extra revenue and popular choices.",
    ],
  },
];

const USE_CASES = [
  { icon: "/assets/icons/workflow.svg", title: "Curtains and blinds", body: "Price by width and drop, then collect heading, lining and fitting choices." },
  { icon: "/assets/icons/layers.svg", title: "Furniture", body: "Price tabletops, shelves or panels from your size table, and offer wood finishes and leg styles." },
  { icon: "/assets/icons/app-square.svg", title: "Home decor", body: "Sell cushions, rugs or wall art with size, fabric and frame choices." },
  { icon: "/assets/icons/award-badge.svg", title: "Personalized gifts and jewelry", body: "Collect engraving text, ring details, photos and gift messages." },
  { icon: "/assets/icons/note.svg", title: "Printed goods and apparel", body: "Take logos, names and numbers with the order." },
  { icon: "/assets/icons/timer.svg", title: "Food and made-to-order items", body: "Ask for flavors, messages and pickup or delivery dates." },
];

const DESIGN_CARD = [
  { title: "Colors, borders and text sizes", body: "Match the options to your theme." },
  { title: "Custom CSS and your own fonts", body: "Fine-tune the details." },
  { title: "Translated options", body: "Show each option in your store’s languages." },
  { title: "Store messages", body: "Available in nine languages and editable." },
];

const PLAN_ROWS = [
  ["Unlimited option sets and products", "Everything in Free", "Everything in Pro"],
  ["Text, numbers, dropdowns, checkboxes and swatches", "Extra prices on options", "Add-on products with their own stock"],
  ["Conditional logic and templates", "Width and height price tables", "Live text preview"],
  ["Fabric calculator", "File uploads and date fields", "Edit options in cart and customer-tag rules"],
  ["Choices saved on orders", "Design controls and translations", "Analytics"],
];

const TEAM_CARD = [
  { title: "Built by Icecube Digital", body: "Commerce engineering since 2008." },
  { title: "Shopify store experience", body: "Design and development for merchants." },
  { title: "Made-to-measure know-how", body: "Custom-size selling on Shopify and beyond." },
  { title: "Support and documentation", body: "Replies within 1 to 2 business days." },
];

const FAQS = [
  { question: "How is SizeCraft different from Shopify variants?", answer: "Variants are separate sellable versions of a product, limited to three option types. SizeCraft adds fields and choices on top of them, so you can collect text, files and measurements without creating a variant for every combination." },
  { question: "Which features are free?", answer: "The Free plan includes unlimited option sets and products, core option types, color swatches, conditional logic, templates, the fabric calculator and order details. Extra prices on options, size tables and file uploads need a paid plan." },
  { question: "Do I need a developer to set it up?", answer: "No. You create the option set in the app, then switch on the app embed and add the block in your theme editor." },
  { question: "Will SizeCraft work with my theme?", answer: "It is made for Online Store 2.0 themes and does not change theme code. On some themes, collection page quick add or Buy it now buttons can skip the options, so test those and turn quick add off for products with required fields." },
  { question: "Can customers enter sizes in inches?", answer: "Yes, with the width and height price table, which supports inches, centimeters and millimeters. The fabric calculator also lets shoppers enter sizes in inches or centimeters." },
  { question: "What happens if I move to a lower plan?", answer: "Your option sets are not deleted. Features from the higher plan are hidden on your store until you upgrade again." },
  { question: "What happens to my data if I uninstall?", answer: "App data is deleted 48 hours after you uninstall. SizeCraft does not store customer names, email addresses or postal addresses." },
  {
    question: "My product needs a custom calculator. Can you build one?",
    answer: [
      "Yes. For pricing rules an app cannot cover, see our ",
      { text: "custom blinds configurator and price calculator development", href: "/blinds-product-configurator-price-calculator-development-services/" },
      ".",
    ],
  },
];

export default function ShopifyProductOptionsAppPage() {
  return (
    <>
      <YoastSchema uri={URI} page={{ name: TITLE, description: DESCRIPTION, crumbs: [["Shopify Product Options App"]] }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_SCHEMA) }} />
      <TrackButtonClicks href={APP_STORE_URL} event="sizecraft_install_click" />
      <Header />
      <main>
        <SpecialHero
          eyebrow="SizeCraft Product Options by Icecube Digital"
          heading={["Shopify Product Options App for ", { accent: "Custom and Made-to-Measure Products" }]}
          paragraphs={["Let customers choose colors, add names, upload files and enter their own sizes on your product page. SizeCraft keeps every choice with the order, so your team knows exactly what to make."]}
          primary={INSTALL}
          secondary={{ label: "Read the setup guide", href: SETUP_URL }}
          chips={["Free plan available", "14-day free trial on paid plans", "No theme code changes"]}
          media={
            <div className="overflow-hidden rounded-2xl border border-primary/50 bg-black-light shadow-2xl shadow-primary/10">
              <img
                src="/assets/sizecraft/sizecraft-product-options-page.webp"
                alt="SizeCraft custom product options on a Shopify product page"
                width={760}
                height={600}
                fetchPriority="high"
                className="h-auto w-full"
              />
            </div>
          }
        />

        <TrustStrip label="Trusted commerce engineering since 2008" items={["Built and supported by Icecube Digital"]} />

        <StatTiles items={TILES} />

        <MediaRows
          className="border-t-0"
          rows={[
            {
              eyebrow: "What It Is",
              title: "More ways to sell one product, without more variants.",
              paragraphs: [
                "Shopify variants allow up to three options per product. That runs out quickly when a shopper wants to pick a fabric, add an engraving, choose a lining and give you a window width.",
                "SizeCraft Product Options adds those choices as fields on the product page. You build an option set once and show it on the products that need it. Your variants stay as they are.",
              ],
              bullets: [
                "Create option sets from scratch or start with a ready-made template",
                "Show follow-up questions only when they apply",
                "Receive each customer’s choices on the order",
              ],
              image: shot("sizecraft-option-set-editor", 1400, 793, "Building an option set in the SizeCraft Shopify app"),
            },
          ]}
        />

        <MediaRows
          eyebrow="How It Works"
          title="From empty product page to first custom order."
          rows={[{ steps: STEPS, image: shot("sizecraft-theme-editor-block", 1450, 664, "Adding the SizeCraft Product options block in the Shopify theme editor") }]}
        />

        <ContactSection
          eyebrow="Talk to Us"
          title="Tell us what your products need."
          subtitle="Ask about SizeCraft, setup on your store or a custom calculator."
          points={[
            "What you sell and which options shoppers need to choose",
            "How you price custom sizes today",
            "Your store address, if it is already live",
          ]}
          buttonLabel="Send Message"
        />

        <FeatureCards eyebrow="Option Types" title="Custom product options your customers can understand." items={OPTION_TYPES} />

        <MediaRows
          className="bg-black-light"
          eyebrow="Made to Measure"
          title="Two ways to price custom sizes."
          rows={PRICING_METHODS}
          footnote={[
            "Use one of these two methods on each product. Selling blinds that need inch fractions, motor options or supplier price rules? Our guide to ",
            { text: "made-to-measure builds for blinds and curtain stores", href: "/shopify-development-for-blinds-curtains-stores/" },
            " explains when an app is enough and when it is not.",
          ]}
        />

        <MediaRows rows={[SMART_FORMS]} />

        <TopicCards items={TOPICS} />

        <FeatureCards eyebrow="Use Cases" title="Built for products that are rarely one size fits all." items={USE_CASES} />

        <StackCard
          eyebrow="Design and Languages"
          title="It should look like your store."
          paragraphs={["Pro gives you control over colors, borders, text sizes, custom CSS and your own fonts. You can also translate each option into your store’s languages. Standard store messages are available in nine languages and can be edited."]}
          stackLabel="What You Can Change"
          stackItems={DESIGN_CARD}
        />

        <PlanTable
          eyebrow="Plans"
          title="Start free, upgrade when your products need it."
          columns={["Free", "Pro", "Advanced"]}
          rows={PLAN_ROWS}
          footnote={["Current prices are shown on the ", { text: "SizeCraft App Store listing", href: APP_STORE_URL }, "."]}
        />

        <StackCard
          eyebrow="Why SizeCraft"
          title="Made by a team that builds Shopify stores."
          paragraphs={[
            [
              "SizeCraft comes from Icecube Digital, where we design and ",
              { text: "develop Shopify stores", href: "/shopify-development-services/" },
              " for merchants with products that need more than a standard add to cart button. We know made-to-measure selling beyond Shopify too: our ",
              { text: "Visor blinds case study", href: "/case-studies/visor/" },
              " covers a Magento store where every blind is priced to the customer’s exact width and height.",
            ],
            [
              "Support replies within 1 to 2 business days, and the ",
              { text: "documentation", href: GUIDE_URL },
              " walks through setup, pricing tables and order details.",
            ],
          ]}
          stackLabel="Behind the App"
          stackItems={TEAM_CARD}
        />

        <FaqAccordion eyebrow="Good to Know" title="Frequently asked questions" items={FAQS} />

        <CtaBand
          eyebrow="Start Today"
          text="Give every customer the right options before they order."
          subtitle="Install SizeCraft Product Options, build your first option set and test it on one product."
          primary={INSTALL}
          secondary={{ label: "Talk to our Shopify team", href: "/contact-us/" }}
        />
      </main>
      <PageSchema uri={URI} faqs={FAQS} />
      <Footer />
    </>
  );
}
