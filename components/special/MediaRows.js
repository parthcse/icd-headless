import renderParts from "./renderParts";
import Screenshot from "./Screenshot";
import SectionHeading from "./SectionHeading";
import CheckPrimaryIcon from "@/components/icons/CheckPrimaryIcon";

/**
 * Text beside a screenshot, one row per topic. `reverse` puts the picture on
 * the left on desktop; on phones the text always comes first.
 *
 * Props: { eyebrow?, title?, footnote?, className?, rows: [
 *   { eyebrow?, title?, paragraphs?, bullets?, steps?: [{title, body}],
 *     reverse?, image } ] }
 * With a section `title`, row titles are H3; without one they are H2. Strings
 * may also be renderParts parts. `image` is the props of a <Screenshot>.
 */
export default function MediaRows({ eyebrow, title, footnote, rows = [], className = "" }) {
  const Heading = title ? "h3" : "h2";
  return (
    <section className={`special-media-rows full-section ${className}`}>
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="space-y-12 lg:space-y-20">
          {rows.map((row, i) => (
            <div key={i} className="grid items-center gap-8 lg:grid-cols-12 xl:gap-12 animate fadeUp">
              <div className="min-w-0 lg:col-span-5">
                {row.eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-primary">{row.eyebrow}</p>}
                {row.title && <Heading className={`mb-5 font-bold leading-tight ${title ? "font-24" : "font-36"}`}>{row.title}</Heading>}
                {row.paragraphs?.map((p, j) => (
                  <p key={j} className="mb-4 text-muted leading-relaxed last:mb-0">{renderParts(p)}</p>
                ))}
                {row.bullets && (
                  <ul className="mt-5 space-y-3">
                    {row.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckPrimaryIcon className="mt-0.5 w-[1.4em] shrink-0" />
                        <span>{renderParts(b)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {row.steps && (
                  <ol className="space-y-5">
                    {row.steps.map((s, j) => (
                      <li key={j} className="flex items-start gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-black">{j + 1}</span>
                        <div>
                          <h3 className="mb-1 font-22">{s.title}</h3>
                          <p className="mb-0 text-muted leading-relaxed">{s.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              <div className={`min-w-0 lg:col-span-7 ${row.reverse ? "lg:order-first" : ""}`}>
                <Screenshot {...row.image} />
              </div>
            </div>
          ))}
        </div>
        {footnote && <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted animate fadeUp">{renderParts(footnote)}</p>}
      </div>
    </section>
  );
}
