import { SITE_URL, ORGANIZATION_ID } from "@/lib/site-schema";
import { SERVICE_SCHEMA } from "@/lib/service-schema-data";

/**
 * Service JSON-LD for service / packages / city pages (schema audit, section 5).
 * Replaces the CMS "Product" block, which marked services up as products with a
 * $25 / $20 price. The data per page lives in lib/service-schema-data.js.
 */

const COUNTRY_NAMES = {
  US: "United States",
  GB: "United Kingdom",
  AU: "Australia",
  CA: "Canada",
};

/** True when this uri has an entry in the audit's Service data. */
export function hasServiceSchema(uri) {
  return Object.prototype.hasOwnProperty.call(SERVICE_SCHEMA, uri);
}

const countryNode = (code = "US") => ({ "@type": "Country", name: COUNTRY_NAMES[code] });

function areaServedFor(area) {
  if (Array.isArray(area)) {
    return area.map((code) => ({ "@type": "Country", name: COUNTRY_NAMES[code] }));
  }
  if (area && typeof area === "object" && area.city) {
    // The city, placed inside its own country (US unless the entry says otherwise).
    // Kept as ONE city node on purpose: it names the country without claiming that
    // the page serves the whole country.
    return { "@type": "City", name: area.city, containedInPlace: countryNode(area.country) };
  }
  return undefined;
}

// One offer descriptor from the data file -> a schema.org Offer. Prices are USD
// unless the descriptor says otherwise, and must match what the page shows (see
// the notes at the top of the data file).
function offerFor(d, serviceType, url) {
  const currency = d.currency || "USD";
  const spec = (price, unit, name) => ({
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: currency,
    ...(unit && { unitCode: unit }),
    ...(name && { name }),
  });
  if (d.minPrice) {
    return {
      "@type": "Offer",
      name: `${serviceType}, starting price`,
      url,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        minPrice: d.minPrice,
        priceCurrency: currency,
        ...(d.unit && { unitCode: d.unit }),
      },
    };
  }
  return {
    "@type": "Offer",
    name: d.name,
    url,
    priceSpecification: Array.isArray(d.price) ? d.price.map(([p, u, n]) => spec(p, u, n)) : spec(d.price, d.unit),
  };
}

/** The generated Service node for a page, or null when the uri has no entry. */
export function buildServiceSchema(uri, description) {
  if (!hasServiceSchema(uri)) return null;
  const [serviceType, area, offerData] = SERVICE_SCHEMA[uri];
  const url = `${SITE_URL}${uri}`;
  const areaServed = areaServedFor(area);
  const offers = offerData?.map((d) => offerFor(d, serviceType, url));
  const desc = String(description || "").replace(/\s+/g, " ").trim();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: serviceType,
    serviceType,
    ...(desc && { description: desc }),
    url,
    mainEntityOfPage: { "@id": url },
    provider: { "@id": ORGANIZATION_ID },
    ...(areaServed && { areaServed }),
    ...(offers?.length && { offers: offers.length === 1 ? offers[0] : offers }),
  };
}

// SEO-authored city Service nodes put the city inside a State; add the country
// above the state (or on the city when there is no state) so the chain is complete.
function placeCityInCountry(areaServed, code) {
  const city = Array.isArray(areaServed) ? areaServed[0] : areaServed;
  if (!city || city["@type"] !== "City") return;
  const place = city.containedInPlace;
  if (!place) city.containedInPlace = countryNode(code);
  else if (place["@type"] === "State" && !place.containedInPlace) place.containedInPlace = countryNode(code);
}

const typesOf = (node) => [].concat(node?.["@type"] || []);

/**
 * Clean one parsed JSON-LD value from the CMS (`seoSchemaData`) for `uri`:
 *  - drops every Product node (the site sells services, not products);
 *  - drops every FAQPage node (rebuilt from the visible FAQs, see lib/faq-schema.js);
 *  - drops every BreadcrumbList (Yoast already supplies the page's one);
 *  - on pages with Service data, drops every CMS Service node and lets the generated
 *    one (data file) take its place, so schema stays in step with the page. The one
 *    exception is CITY pages: the SEO-authored Service node there is kept (provider
 *    pointed at the one Organization, the city placed inside its country).
 * Returns the cleaned value, or null when nothing is left. `state.hasService`
 * is set when a Service node was kept.
 */
export function cleanServiceNodes(parsed, uri, state) {
  const managed = hasServiceSchema(uri);
  const keep = (node) => {
    if (!node || typeof node !== "object") return true;
    const types = typesOf(node);
    if (["Product", "FAQPage", "BreadcrumbList"].some((type) => types.includes(type))) return false;
    if (types.includes("Service") && managed) {
      const area = SERVICE_SCHEMA[uri][1];
      if (area?.city && node["@id"] && node.serviceType) {
        node.provider = { "@id": ORGANIZATION_ID };
        placeCityInCountry(node.areaServed, area.country);
        state.hasService = true;
        return true;
      }
      return false;
    }
    return true;
  };

  if (Array.isArray(parsed)) {
    const kept = parsed.filter(keep);
    return kept.length ? kept : null;
  }
  if (parsed && Array.isArray(parsed["@graph"])) {
    const graph = parsed["@graph"].filter(keep);
    return graph.length ? { ...parsed, "@graph": graph } : null;
  }
  return keep(parsed) ? parsed : null;
}
