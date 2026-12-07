import { Fragment } from "react";
import Link from "next/link";
import Carousel from "@/components/common/Carousel";
import { getPortfolioNodesByIds } from "@/lib/wp-home-data";
import { linkAttrs } from "@/lib/link-attrs";

const BTN_ARROW_PATH = "M0.703125 12.0312C0.494792 12.0312 0.3125 11.9792 0.15625 11.875C0.0520833 11.7188 0 11.5365 0 11.3281C0 11.1198 0.078125 10.9635 0.234375 10.8594L9.6875 1.32812H2.10938C1.90104 1.32812 1.71875 1.27604 1.5625 1.17188C1.45833 1.01562 1.40625 0.859375 1.40625 0.703125C1.40625 0.494792 1.45833 0.338542 1.5625 0.234375C1.71875 0.078125 1.90104 0 2.10938 0H11.3281C11.5365 0 11.6927 0.078125 11.7969 0.234375C11.9531 0.338542 12.0312 0.494792 12.0312 0.703125V9.92188C12.0312 10.1302 11.9531 10.3125 11.7969 10.4688C11.6927 10.5729 11.5365 10.625 11.3281 10.625C11.1198 10.625 10.9375 10.5729 10.7812 10.4688C10.6771 10.3125 10.625 10.1302 10.625 9.92188V2.42188L1.17188 11.875C1.06771 11.9792 0.911458 12.0312 0.703125 12.0312Z";

// Same inline link/bold parts the other sections support, so the intro and the
// footer note can carry a contextual link.
function renderParts(parts) {
  return parts.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : part.bold ? (
      <strong key={i} className="font-semibold">{part.bold}</strong>
    ) : (
      <a key={i} href={part.href} {...linkAttrs(part.href)} className="text-primary font-semibold inline underline">{part.text}</a>
    )
  );
}

function extractParagraphs(html) {
  const matches = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => m[1].trim());
  if (matches.length) return matches.filter(Boolean);
  return html.trim() ? [html.trim()] : [];
}

function mapNodeToPortfolioItem(node) {
  const fields = node.portfolioFields || {};
  return {
    href: node.slug ? `/portfolio/${node.slug}/` : "",
    image: node.featuredImage?.node?.sourceUrl || "",
    imageAlt: node.featuredImage?.node?.altText || fields.portfolioTitle || node.title,
    clientName: fields.portfolioTitle || node.title,
    metrics: (fields.portfolioMetrics || []).map((m) => ({
      value: m.metricsValue,
      label: m.metricsLabel,
    })),
    // ACF WYSIWYG, so it arrives as HTML; empty until the SEO team fills it in.
    whatWeDid: extractParagraphs(fields.portfolioWhatWeDid || ""),
    testimonialParagraphs: extractParagraphs(fields.portfolioShortDescription || ""),
    authorName: fields.portfolioAuthorName,
    authorTitle: fields.portfolioAuthorDesignation,
  };
}

/**
 * Client Success / Portfolio section. `data.postIds` is an array of
 * WordPress `portfolio` post IDs fetched live via WPGraphQL.
 */
export default async function ServicesPortfolioSection({ data }) {
  const nodes = await getPortfolioNodesByIds(data.postIds);
  const portfolioItems = nodes.map(mapNodeToPortfolioItem);

  if (!portfolioItems.length) return null;

  return (
    <section className="services-portfolio text-center full-section">
      <div className="container">
        <div className="heading-wrap animate fadeUp">
          {data.eyebrow && <h3 className="font-48">{data.eyebrow}</h3>}
          <h2 className="main-title pb-2">{data.title}</h2>
          {Array.isArray(data.subtitle)
            ? data.subtitle.map((p, i) => (
                <p key={i} className="mx-auto max-w-5xl">{Array.isArray(p) ? renderParts(p) : p}</p>
              ))
            : <p className="mx-auto max-w-5xl">{Array.isArray(data.subtitle) ? renderParts(data.subtitle) : data.subtitle}</p>}
        </div>
        {/* Swipeable slider below md (one card at a time, arrows on the image —
            .slider-nav-on-image); the usual 2/3-column grid from md up. See
            Carousel.js → mobileOnly. */}
        <Carousel
          mobileOnly
          responsive={{ 0: 1 }}
          gap={16}
          className="leading-normal slider-nav-on-image"
          navAnchor="figure"
          stageClassName="md:grid-cols-2 lg:grid-cols-3 md:gap-space-small"
        >
          {portfolioItems.map((item, i) => (
            <div key={i} className="column group">
              <figure className="overflow-hidden">
                {item.href ? (
                  <Link href={item.href}>
                    <img loading="lazy"
                      src={item.image}
                      alt={item.clientName}
                      className="w-full aspect-[1.16] object-cover transition-all duration-500 group-hover:scale-105 ease-out"
                    />
                  </Link>
                ) : (
                  <img loading="lazy"
                    src={item.image}
                    alt={item.clientName}
                    className="w-full aspect-[1.16] object-cover transition-all duration-500 group-hover:scale-105 ease-out"
                  />
                )}
              </figure>
              <h3 className="font-30 font-bold mb-0 pt-space-small">
                {item.href ? (
                  <Link href={item.href} className="transition-colors hover:text-primary">{item.clientName}</Link>
                ) : (
                  item.clientName
                )}
              </h3>
              {item.metrics.length > 0 && (
                <div className="grid grid-cols-2 border-y border-white/15 my-[clamp(0.625rem,0.0481rem+1.60255vw,1.25rem)] py-[clamp(0.625rem,0.0481rem+1.60255vw,1.25rem)]">
                  {item.metrics.map((m, j) => (
                    <div key={j} className={`column px-1${j === 0 ? " border-r border-white/15" : ""}`}>
                      <p className="font-48 font-bold text-primary"><small>{m.value}</small></p>
                      <p className="font-semibold">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}
              {item.whatWeDid.length > 0 && (
                // Dashed rule only when a description follows, so the line never
                // dangles under the last block in the card.
                <div
                  className={`text-box space-y-2 mb-4${
                    item.testimonialParagraphs.length > 0 || item.authorName
                      ? " border-b border-dashed border-white/25 pb-4"
                      : ""
                  }`}
                >
                  <p>
                    <strong className="font-semibold">{data.whatWeDidLabel || "What we did:"}</strong>{" "}
                    <span dangerouslySetInnerHTML={{ __html: item.whatWeDid[0] }} />
                  </p>
                  {item.whatWeDid.slice(1).map((p, k) => (
                    <p key={k} dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                </div>
              )}
              {(item.testimonialParagraphs.length > 0 || item.authorName) && (
                <div className="text-box space-y-4">
                  {item.testimonialParagraphs.map((p, k, arr) => {
                    const isFirst = k === 0;
                    const isLast = k === arr.length - 1;
                    const html = `${isFirst ? "“" : ""}${p}${isLast ? "”" : ""}`;
                    return <p key={k} dangerouslySetInnerHTML={{ __html: html }} />;
                  })}
                  {item.authorName && <p className="font-22 font-bold">{item.authorName}</p>}
                  {item.authorTitle && <p className="!m-0">{item.authorTitle}</p>}
                </div>
              )}
            </div>
          ))}
        </Carousel>
        {/* Optional line under the cards, before the CTA — used to point at a
            fuller case study without adding another section. */}
        {data.footerNote && (
          <p className="mx-auto max-w-5xl pt-space-small leading-relaxed">
            {Array.isArray(data.footerNote) ? renderParts(data.footerNote) : data.footerNote}
          </p>
        )}
        {data.portfolioCtaLabel && (
          <div className="btn-wrap text-center pt-space-mini">
            <a href={data.portfolioCtaHref || "#"} className="btn btn-primary">
              {data.portfolioCtaLabel}
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 13 13" fill="currentColor">
                <path d={BTN_ARROW_PATH} />
              </svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
