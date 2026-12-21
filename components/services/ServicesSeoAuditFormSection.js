import ContactForm from "@/components/common/ContactForm";

export default function ServicesSeoAuditFormSection({ data }) {
  return (
    <section className="services-seo-audit-form full-section">
      <div className="container">
        <div className="heading-wrap xl:pb-16 animate fadeUp">
          <h3 className="font-48">{data.eyebrow}</h3>
          <h2 className="main-title mb-0">{data.title}</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-mini xl:gap-space items-center">
          <div className="min-w-0 flex-1">
            {data.intro && <p className="mb-3 font-semibold">{data.intro}</p>}
            {data.bullets?.length > 0 && (
              <ul className="mb-6 list-disc space-y-2 pl-5">
                {data.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            )}
            <ContactForm variant="split" buttonLabel={data.buttonLabel} />
          </div>
          <figure>
            <img loading="lazy" src={data.image} alt={data.imageAlt || ""} />
          </figure>
        </div>
      </div>
    </section>
  );
}
