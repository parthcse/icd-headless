const SITE = "https://www.icecubedigital.com";
export const SITE_URL = SITE;

// ONE company entity: Organization, @id ${SITE}/#organization. Rendered once by
// <SiteSchema/> in the root layout, so provider/publisher references on any page
// resolve to this same node. Deliberately NOT present: LocalBusiness, aggregateRating,
// priceRange, geo, openingHoursSpecification, department, areaServed lists.
// Do not re-add a self-assigned rating (self-serving, ineligible for stars) and do
// not add a telephone (phone numbers are removed sitewide: email only).
const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Icecube Digital",
  url: `${SITE}/`,
  foundingDate: "2008",
  description:
    "IceCube Digital is a top-rated eCommerce website design, development and digital marketing company, creating beautiful web experiences to grow brands online.",
  // Schema-only logo (>=112x112, readable on white: dark wordmark on white). The
  // header logo (header-logo.svg) is separate and unchanged.
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE}/#logo`,
    url: `${SITE}/assets/photos/icecube-digital-logo.png`,
    width: 480,
    height: 240,
  },
  email: "hello@icecubedigital.com",
  founder: [
    { "@type": "Person", "@id": `${SITE}/team/bhavin-m/#person`, name: "Bhavin Madariya", url: `${SITE}/team/bhavin-m/` },
    { "@type": "Person", "@id": `${SITE}/team/parth-p/#person`, name: "Parth Patel", url: `${SITE}/team/parth-p/` },
  ],
  // The four offices listed on /contact-us/ (components/contact/ContactOfficesSection.js).
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "160 Locksunart Way, Apt 3",
      addressLocality: "Sunnyvale",
      addressRegion: "CA",
      postalCode: "94087",
      addressCountry: "US",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Lyndale Farmhouse, Chester High Road",
      addressLocality: "Neston",
      postalCode: "CH64 3TH",
      addressCountry: "GB",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "20 Goodhall St",
      addressLocality: "Northfield",
      addressRegion: "SA",
      postalCode: "5085",
      addressCountry: "AU",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "310, Sarthik - II, Opp. Rajpath Club, Sarkhej - Gandhinagar Hwy, Bodakdev",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380054",
      addressCountry: "IN",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "hello@icecubedigital.com",
  },
  // Footer + /why-work-with-us/ links, plus YouTube and Pinterest carried over from the previous schema.
  sameAs: [
    "https://www.linkedin.com/company/ice-cube-digital/",
    "https://www.instagram.com/icecubedigital/",
    "https://www.facebook.com/IcecubeDigital",
    "https://x.com/IcecubeDigital",
    "https://www.goodfirms.co/company/icecube-digital",
    "https://www.youtube.com/channel/UClVinGrBJ45XuOL_Q65WGEA/",
    "https://www.pinterest.com/icecubedigital/",
    "https://clutch.co/profile/icecube-digital",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: "Icecube Digital",
  description: organization.description,
  publisher: { "@id": `${SITE}/#organization` },
  inLanguage: "en-US",
};

export const ORGANIZATION_ID = organization["@id"];

// Single <script>: the Organization plus the WebSite that points at it.
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [organization, website],
};

export const siteSchemas = [siteGraph];
