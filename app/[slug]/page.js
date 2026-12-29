import { Fragment } from "react";
import { notFound } from "next/navigation";
import { SERVICES_SLUGS, getServiceData } from "@/lib/services/index";
import { getYoastMetadataByUri, canonicalUrl } from "@/lib/seo";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import YoastSchema from "@/components/common/YoastSchema";
import PageSchema from "@/components/common/PageSchema";
import GetQuoteSection from "@/components/home/GetQuoteSection";
import WeServeSection from "@/components/home/WeServeSection";
import TrustedClientsSection from "@/components/common/TrustedClientsSection";

import ServicesBannerSection from "@/components/services/ServicesBannerSection";
import ServicesSimpleBanner from "@/components/services/ServicesSimpleBanner";
import ServicesAchievementsSection from "@/components/services/ServicesAchievementsSection";
import ServicesPortfolioSection from "@/components/services/ServicesPortfolioSection";
import ServicesCaseStudySection from "@/components/services/ServicesCaseStudySection";
import ServicesCheckListSection from "@/components/services/ServicesCheckListSection";
import ServicesImageTextSection from "@/components/services/ServicesImageTextSection";
import ServicesInfoBoxSection from "@/components/services/ServicesInfoBoxSection";
import ServicesTableCompareAdvanced from "@/components/services/ServicesTableCompareAdvanced";
import ServicesTablePricingPlansTabs from "@/components/services/ServicesTablePricingPlansTabs";
import ServicesTableInfoCards from "@/components/services/ServicesTableInfoCards";
import ServicesTablePackages from "@/components/services/ServicesTablePackages";
import ServicesTablePackagesAccordion from "@/components/services/ServicesTablePackagesAccordion";
import ServicesScrollNavigation from "@/components/services/ServicesScrollNavigation";
import ServicesTablePricingPlans from "@/components/services/ServicesTablePricingPlans";
import ServicesCtaSection from "@/components/services/ServicesCtaSection";
import ServicesTopIconBoxSection from "@/components/services/ServicesTopIconBoxSection";
import ServicesLeftIconBoxSection from "@/components/services/ServicesLeftIconBoxSection";
import ServicesProcessStepSection from "@/components/services/ServicesProcessStepSection";
import ServicesFaqSection from "@/components/services/ServicesFaqSection";
import ServicesCeoCtaSection from "@/components/services/ServicesCeoCtaSection";
import ServicesMilestoneSection from "@/components/services/ServicesMilestoneSection";
import ServicesPlainTextSection from "@/components/services/ServicesPlainTextSection";
import ServicesTestimonialSection from "@/components/services/ServicesTestimonialSection";
import ServicesInfoSection from "@/components/services/ServicesInfoSection";
import ServicesSeoAuditFormSection from "@/components/services/ServicesSeoAuditFormSection";
import ServicesTableSeoPlans from "@/components/services/ServicesTableSeoPlans";
import ServicesTableBasic from "@/components/services/ServicesTableBasic";
import ServicesTableCompare from "@/components/services/ServicesTableCompare";

/**
 * Every renderable section, keyed by the name used in `sectionOrder` / the
 * service data file. `banner`, `getQuote`, and `weServe` always render;
 * everything else only renders when the matching `data.<key>` is present.
 *
 * To add a new section: build the component and add it here. It will then
 * be available to use as a key in any service data file.
 */
const SECTION_RENDERERS = {
  banner: (data) => <ServicesBannerSection data={data.banner} />,
  simpleBanner: (data) => data.simpleBanner && <ServicesSimpleBanner data={data.simpleBanner} />,
  milestone: (data) => data.milestone && <ServicesMilestoneSection data={data.milestone} />,
  achievements: (data) => data.achievements && <ServicesAchievementsSection data={data.achievements} />,
  testimonials: (data) => data.testimonials && <ServicesTestimonialSection data={data.testimonials} />,
  portfolio: (data) => data.portfolio && <ServicesPortfolioSection data={data.portfolio} />,
  caseStudy: (data) => data.caseStudy && <ServicesCaseStudySection data={data.caseStudy} />,
  getQuote: () => <GetQuoteSection />,
  getQuoteSecondary: (data) => data.getQuoteSecondary && <GetQuoteSection />,
  plainText: (data) => data.plainText && <ServicesPlainTextSection data={data.plainText} />,
  plainTextSecondary: (data) => data.plainTextSecondary && <ServicesPlainTextSection data={data.plainTextSecondary} />,
  plainTextTertiary: (data) => data.plainTextTertiary && <ServicesPlainTextSection data={data.plainTextTertiary} />,
  plainTextQuaternary: (data) => data.plainTextQuaternary && <ServicesPlainTextSection data={data.plainTextQuaternary} />,
  plainTextQuinary: (data) => data.plainTextQuinary && <ServicesPlainTextSection data={data.plainTextQuinary} />,
  checkList: (data) => data.checkList && <ServicesCheckListSection data={data.checkList} />,
  checkListSecondary: (data) => data.checkListSecondary && <ServicesCheckListSection data={data.checkListSecondary} />,
  checkListTertiary: (data) => data.checkListTertiary && <ServicesCheckListSection data={data.checkListTertiary} />,
  checkListQuaternary: (data) => data.checkListQuaternary && <ServicesCheckListSection data={data.checkListQuaternary} />,
  imageText: (data) => data.imageText && <ServicesImageTextSection data={data.imageText} />,
  imageTextSecondary: (data) =>
    data.imageTextSecondary && <ServicesImageTextSection data={data.imageTextSecondary} />,
  imageTextTertiary: (data) =>
    data.imageTextTertiary && <ServicesImageTextSection data={data.imageTextTertiary} />,
  imageTextQuaternary: (data) =>
    data.imageTextQuaternary && <ServicesImageTextSection data={data.imageTextQuaternary} />,
  // Repeatable image-text sections: an array renders one ServicesImageTextSection per entry,
  // in place. Use this instead of numbered imageText keys when a page stacks several.
  imageTextBlocks: (data) =>
    data.imageTextBlocks?.map((block, i) => <ServicesImageTextSection key={i} data={block} />),
  imageTextBlocksSecondary: (data) =>
    data.imageTextBlocksSecondary?.map((block, i) => <ServicesImageTextSection key={i} data={block} />),
  infoBox: (data) => data.infoBox && <ServicesInfoBoxSection data={data.infoBox} />,
  infoBoxSecondary: (data) => data.infoBoxSecondary && <ServicesInfoBoxSection data={data.infoBoxSecondary} />,
  infoBoxTertiary: (data) => data.infoBoxTertiary && <ServicesInfoBoxSection data={data.infoBoxTertiary} />,
  infoBoxQuaternary: (data) => data.infoBoxQuaternary && <ServicesInfoBoxSection data={data.infoBoxQuaternary} />,
  tableCompareAdvanced: (data) =>
    data.tableCompareAdvanced && <ServicesTableCompareAdvanced data={data.tableCompareAdvanced} />,
  tablePricingPlansTabs: (data) =>
    data.tablePricingPlansTabs && <ServicesTablePricingPlansTabs data={data.tablePricingPlansTabs} />,
  tableSeoPlans: (data) => data.tableSeoPlans && <ServicesTableSeoPlans data={data.tableSeoPlans} />,
  tableBasic: (data) => data.tableBasic && <ServicesTableBasic data={data.tableBasic} />,
  tableBasicSecondary: (data) => data.tableBasicSecondary && <ServicesTableBasic data={data.tableBasicSecondary} />,
  tableBasicTertiary: (data) => data.tableBasicTertiary && <ServicesTableBasic data={data.tableBasicTertiary} />,
  tableBasicQuaternary: (data) => data.tableBasicQuaternary && <ServicesTableBasic data={data.tableBasicQuaternary} />,
  tableBasicQuinary: (data) => data.tableBasicQuinary && <ServicesTableBasic data={data.tableBasicQuinary} />,
  tableInfoCards: (data) => data.tableInfoCards && <ServicesTableInfoCards data={data.tableInfoCards} />,
  tablePackages: (data) => data.tablePackages && <ServicesTablePackages data={data.tablePackages} />,
  tablePackagesAccordion: (data) => data.tablePackagesAccordion && <ServicesTablePackagesAccordion data={data.tablePackagesAccordion} />,
  scrollNavigation: (data) => data.scrollNavigation && <ServicesScrollNavigation data={data.scrollNavigation} />,
  tablePricingPlans: (data) => data.tablePricingPlans && <ServicesTablePricingPlans data={data.tablePricingPlans} />,
  seoAuditForm: (data) => data.seoAuditForm && <ServicesSeoAuditFormSection data={data.seoAuditForm} />,
  cta: (data) => data.cta && <ServicesCtaSection data={data.cta} />,
  ctaSecondary: (data) => data.ctaSecondary && <ServicesCtaSection data={data.ctaSecondary} />,
  ctaTertiary: (data) => data.ctaTertiary && <ServicesCtaSection data={data.ctaTertiary} />,
  topIconBox: (data) => data.topIconBox && <ServicesTopIconBoxSection data={data.topIconBox} />,
  topIconBoxSecondary: (data) => data.topIconBoxSecondary && <ServicesTopIconBoxSection data={data.topIconBoxSecondary} />,
  topIconBoxTertiary: (data) => data.topIconBoxTertiary && <ServicesTopIconBoxSection data={data.topIconBoxTertiary} />,
  topIconBoxQuaternary: (data) => data.topIconBoxQuaternary && <ServicesTopIconBoxSection data={data.topIconBoxQuaternary} />,
  topIconBoxQuinary: (data) => data.topIconBoxQuinary && <ServicesTopIconBoxSection data={data.topIconBoxQuinary} />,
  leftIconBox: (data) => data.leftIconBox && <ServicesLeftIconBoxSection data={data.leftIconBox} />,
  leftIconBoxSecondary: (data) =>
    data.leftIconBoxSecondary && <ServicesLeftIconBoxSection data={data.leftIconBoxSecondary} />,
  leftIconBoxTertiary: (data) =>
    data.leftIconBoxTertiary && <ServicesLeftIconBoxSection data={data.leftIconBoxTertiary} />,
  leftIconBoxQuaternary: (data) =>
    data.leftIconBoxQuaternary && <ServicesLeftIconBoxSection data={data.leftIconBoxQuaternary} />,
  leftIconBoxQuinary: (data) =>
    data.leftIconBoxQuinary && <ServicesLeftIconBoxSection data={data.leftIconBoxQuinary} />,
  processSteps: (data) => data.processSteps && <ServicesProcessStepSection data={data.processSteps} />,
  processStepsSecondary: (data) =>
    data.processStepsSecondary && <ServicesProcessStepSection data={data.processStepsSecondary} />,
  information: (data) => data.information && <ServicesInfoSection data={data.information} />,
  informationSecondary: (data) =>
    data.informationSecondary && <ServicesInfoSection data={data.informationSecondary} />,
  informationTertiary: (data) =>
    data.informationTertiary && <ServicesInfoSection data={data.informationTertiary} />,
  tableCompare: (data) => data.tableCompare && <ServicesTableCompare data={data.tableCompare} />,
  faq: (data) => data.faq && <ServicesFaqSection data={data.faq} />,
  faqSecondary: (data) => data.faqSecondary && <ServicesFaqSection data={data.faqSecondary} />,
  // Both keys render the same site-wide "Our Trusted Clients" grid. `ourClients` is
  // kept as a position marker so the existing service data files keep placing the
  // section where they always did (it replaced the old 5-logo strip).
  ourClients: (data) => data.ourClients && <TrustedClientsSection />,
  trustedClients: (data) => data.trustedClients && <TrustedClientsSection />,
  weServe: () => <WeServeSection />,
  ceoCta: (data) => data.ceoCta && <ServicesCeoCtaSection data={data.ceoCta} />,
};

/**
 * Builds the section order from the order keys are written in the service
 * data file itself (object property order), so editing the order of keys
 * in lib/services/your-slug.js reorders the page. `getQuote` and `weServe`
 * don't have their own data blocks, so if they're not explicitly placed by
 * adding e.g. `getQuote: true` / `weServe: true` as a key, they default to
 * their historical positions (after clientSuccess, and before seoSay).
 */
function buildSectionOrder(data) {
  const order = Object.keys(data).filter((key) => key in SECTION_RENDERERS);

  if (!order.includes("getQuote")) {
    const i = order.indexOf("portfolio");
    order.splice(i >= 0 ? i + 1 : 1, 0, "getQuote");
  }
  if (!order.includes("weServe")) {
    const i = order.indexOf("ceoCta");
    order.splice(i >= 0 ? i : order.length, 0, "weServe");
  }

  return order;
}

export function generateStaticParams() {
  return SERVICES_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = getServiceData(slug);
  if (!data) return {};
  // Prefer live Yoast SEO (title/description/OG/canonical); fall back to the
  // hardcoded values in the service data file when Yoast is unavailable.
  const yoast = await getYoastMetadataByUri(`/${slug}/`);
  return {
    title: data.pageTitle,
    description: data.metaDescription,
    // Self-referencing canonical for pages the CMS does not know (Yoast supplies
    // its own below when it does) — without this they would ship none at all.
    alternates: { canonical: canonicalUrl(`/${slug}/`) },
    ...(yoast || {}),
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const data = getServiceData(slug);
  if (!data) notFound();

  const order = data.sectionOrder ?? buildSectionOrder(data);

  return (
    <>
      <YoastSchema
        uri={`/${slug}/`}
        page={{
          name: data.pageTitle,
          description: data.metaDescription,
          crumbs: [[typeof data.banner?.heading === "string" ? data.banner.heading : data.pageTitle]],
        }}
      />
      <Header />
      <main>
        {order.map((key) => (
          <Fragment key={key}>{SECTION_RENDERERS[key]?.(data)}</Fragment>
        ))}
      </main>
      <PageSchema
        uri={`/${slug}/`}
        description={data.metaDescription}
        faqs={[...(data.faq?.items || []), ...(data.faqSecondary?.items || [])]}
      />
      <Footer />
    </>
  );
}
