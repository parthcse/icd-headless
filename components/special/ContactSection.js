import ContactForm from "@/components/common/ContactForm";
import SectionHeading from "./SectionHeading";
import CheckPrimaryIcon from "@/components/icons/CheckPrimaryIcon";

/**
 * The site's shared contact form for the special landing pages: what to send
 * us on the left, the form on the right.
 *
 * Props: { eyebrow?, title?, subtitle?, points?: string[], buttonLabel? }
 */
export default function ContactSection({ eyebrow, title, subtitle, points = [], buttonLabel }) {
  return (
    <section id="contact-form" className="special-contact full-section">
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="grid gap-8 lg:grid-cols-12 xl:gap-12 animate fadeUp">
          <div className="min-w-0 rounded-2xl border border-white/10 bg-black-light p-6 lg:col-span-5 xl:p-8">
            <p className="mb-5 font-24 font-semibold leading-snug">What to tell us</p>
            <ul className="space-y-3">
              {points.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckPrimaryIcon className="mt-0.5 w-[1.4em] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mb-0 mt-6 border-t border-white/10 pt-6 text-muted">
              Prefer email?{" "}
              <a href="mailto:hello@icecubedigital.com" className="break-all font-semibold text-primary underline">
                hello@icecubedigital.com
              </a>
            </p>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <ContactForm variant="split" buttonLabel={buttonLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
