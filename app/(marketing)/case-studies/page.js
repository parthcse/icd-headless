import Header from "@/components/layout/Header";
import JsonLd from "@/components/common/JsonLd";
import Footer from "@/components/layout/Footer";
import PageSchema from "@/components/common/PageSchema";
import GetQuoteSection from "@/components/home/GetQuoteSection";
import WeServeSection from "@/components/home/WeServeSection";
import CaseStudyGallery from "@/components/case-studies/CaseStudyGallery";
import CaseStudyClientsSection from "@/components/case-studies/CaseStudyClientsSection";
import CaseStudyTestimonials from "@/components/case-studies/CaseStudyTestimonials";
import { getCaseStudyCategories, getCaseStudyPage } from "@/lib/case-studies";
import { canonicalUrl } from "@/lib/seo";
import { buildPageGraph } from "@/lib/page-graph";

// WordPress treats /case-studies/ as an archive, so Yoast has no page metadata for it.
const TITLE = "eCommerce Case Studies: SEO, PPC and Web Development";
const DESCRIPTION =
  "Browse our eCommerce case studies by industry, from healthcare and HVAC to jewelry and furniture. Read the client's problem, then see how we fixed it.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl("/case-studies/") },
};

export default async function CaseStudiesPage() {
  const [categories, firstPage] = await Promise.all([
    getCaseStudyCategories(),
    getCaseStudyPage({ category: "all" }),
  ]);

  return (
    <>
      <JsonLd
        data={buildPageGraph({
          type: "CollectionPage",
          uri: "/case-studies/",
          name: TITLE,
          description: DESCRIPTION,
          crumbs: [["Case Studies"]],
        })}
      />
      <Header />
      <main>
        {/* Top section */}
        <section className="common-top-banner full-section relative border-t-0 pt-32 pb-16 xl:pt-48 xl:pb-24">
          <div className="absolute inset-0">
            <img className="h-full w-full object-cover" aria-hidden="true" src="/assets/photos/home-banner-bg.png" alt="" fetchPriority="high" />
            <span className="common-top-banner-overlay" />
          </div>
          <div className="container relative z-10 mx-auto max-w-5xl py-8 text-center animate fadeUp">
            <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-primary">A Selection Of</p>
            <h1 className="font-semibold leading-tight">Our Best Work</h1>
            <p className="mx-auto mt-4 max-w-5xl leading-relaxed text-muted">
              We offer custom design and development services tailored to contribute in the growth of your
              online business. Our experienced team of designers and developers build websites that engage
              your customers and make more sales. Our focus is always to make sure that we don&rsquo;t just
              deliver but over deliver for the trust and money our valued customers put on us. Review our
              project case studies to know how we can partner together to grow your business through our
              ground breaking solutions.
            </p>
          </div>
        </section>

        {/* Filter tabs + case-study cards (heading now lives in the banner above) */}
        <section className="case-study-gallery full-section">
          <div className="container">
            <CaseStudyGallery
              categories={categories}
              initialItems={firstPage.items}
              initialEndCursor={firstPage.endCursor}
              initialHasNextPage={firstPage.hasNextPage}
            />
          </div>
        </section>

        {/* Our Clients */}
        <CaseStudyClientsSection />

        {/* Testimonials — slider + View more reviews (shared) */}
        <CaseStudyTestimonials />

        <GetQuoteSection />

        {/* Countries We Serve */}
        <WeServeSection />
      </main>
      <PageSchema uri="/case-studies/" />
      <Footer />
    </>
  );
}
