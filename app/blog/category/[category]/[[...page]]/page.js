import { notFound } from "next/navigation";
import { canonicalUrl } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogListing from "@/components/blog/BlogListing";
import GetQuoteSection from "@/components/home/GetQuoteSection";
import JsonLd from "@/components/common/JsonLd";
import { getCategoryPage } from "@/lib/blog";
import { stripHtml } from "@/lib/wp-text";
import { getCategoryMeta } from "@/lib/category-meta";
import { buildPageGraph } from "@/lib/page-graph";

export const revalidate = 600;

function parsePage(seg) {
  if (!seg || seg.length === 0) return 1;
  if (seg.length === 2 && seg[0] === "page") {
    const n = Number(seg[1]);
    return Number.isInteger(n) && n >= 2 ? n : null;
  }
  return null;
}

export async function generateMetadata({ params }) {
  const { category, page } = await params;
  const pageNo = Array.isArray(page) && page[1] ? page[1] : null;
  const data = await getCategoryPage(category, pageNo || 1);
  const { title, description } = getCategoryMeta(data?.category, category, Number(pageNo) || 1);
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl(pageNo ? `/blog/category/${category}/page/${pageNo}/` : `/blog/category/${category}/`),
    },
  };
}

export default async function CategoryArchivePage({ params }) {
  const { category, page } = await params;
  const pageNum = parsePage(page);
  if (pageNum === null) notFound();

  const data = await getCategoryPage(category, pageNum);
  if (!data || !data.posts.length || pageNum > data.totalPages) notFound();

  const name = stripHtml(data.category.name);
  const meta = getCategoryMeta(data.category, category);
  return (
    <>
      <Header />
      <main>
        <BlogListing
          posts={data.posts}
          page={data.page}
          totalPages={data.totalPages}
          basePath={`/blog/category/${category}/`}
          eyebrow="Category"
          title={name}
          subtitle={stripHtml(data.category.description) || ""}
        />
        <GetQuoteSection />
      </main>
      {pageNum === 1 && (
        <JsonLd
          data={buildPageGraph({
            type: "CollectionPage",
            uri: `/blog/category/${category}/`,
            name: meta.title,
            description: meta.description,
            crumbs: [["Blog", "/blog/"], [meta.label]],
          })}
        />
      )}
      <Footer />
    </>
  );
}
