/**
 * Side-by-side cards where each topic has its own eyebrow, H2 and text, with no
 * shared section heading.
 *
 * Props: { items: [{ eyebrow, title, paragraphs }] }
 */
export default function TopicCards({ items = [] }) {
  return (
    <section className="special-feature-cards full-section bg-black-light">
      <div className="container">
        <div className="grid gap-5 lg:grid-cols-2 animate fadeUp">
          {items.map((it, i) => (
            <div key={i} className="h-full rounded-xl border border-white/10 bg-black p-6 transition-colors duration-300 hover:border-primary/60">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-primary">{it.eyebrow}</p>
              <h2 className="mb-4 font-24 font-bold leading-snug">{it.title}</h2>
              {it.paragraphs.map((p, j) => (
                <p key={j} className="mb-3 text-muted leading-relaxed last:mb-0">{p}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
