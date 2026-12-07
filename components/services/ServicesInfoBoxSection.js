import { Fragment } from 'react';
import { linkAttrs } from "@/lib/link-attrs";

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

export default function ServicesInfoBoxSection({ data }) {
  // Column layout: default 3-up; `columns: 2` = two-up, `columns: 4` = four-up.
  const itemW =
    data.columns === 2
      ? "w-full sm:w-[calc(50%_-_12px)] lg:w-[calc(50%_-_12px)]"
      : data.columns === 4
      ? "w-full sm:w-[calc(50%_-_12px)] lg:w-[calc(25%_-_18px)]"
      : "w-full sm:w-[calc(50%_-_12px)] lg:w-[calc(33.333%_-_16px)]";
  return (
    <section className="services-infobox full-section">
      <div className="container">
        <div className="heading-wrap animate fadeUp">
          {data.eyebrow && <h3 className="font-48">{data.eyebrow}</h3>}
          {data.title && <h2 className="main-title pb-2">{data.title}</h2>}
          {Array.isArray(data.subtitle)
            ? data.subtitle.map((p, i) => <p key={i} className="mx-auto max-w-5xl">{Array.isArray(p) ? renderParts(p) : p}</p>)
            : data.subtitle && <p className="mx-auto max-w-5xl">{data.subtitle}</p>}
        </div>
        <div className={`flex flex-wrap justify-center ${data.contentAlign === "left" ? "text-left" : "text-center"} gap-6 leading-relaxed`}>
          {data.items.map((item, i) => (
            <div key={i} className={`${itemW} bg-black-light p-8`}>
              <h3 className="font-semibold font-22">{item.title}</h3>
              {item.body && <p>{Array.isArray(item.body) ? renderParts(item.body) : item.body}</p>}
              {item.bodyList && (
                <ul className="list-disc pl-5 space-y-1 text-left">
                  {item.bodyList.map((li, j) => <li key={j}>{Array.isArray(li) ? renderParts(li) : li}</li>)}
                </ul>
              )}
              {item.bodyAfter && <p>{Array.isArray(item.bodyAfter) ? renderParts(item.bodyAfter) : item.bodyAfter}</p>}
            </div>
          ))}
        </div>
        {data.footerNote && (
          <p className="text-center max-w-4xl mx-auto mt-10 leading-relaxed">
            {Array.isArray(data.footerNote) ? renderParts(data.footerNote) : data.footerNote}
          </p>
        )}
      </div>
    </section>
  );
}
