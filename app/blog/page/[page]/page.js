import { notFound } from "next/navigation";
import { canonicalUrl } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogListing from "@/components/blog/BlogListing";
import GetQuoteSection from "@/components/home/GetQuoteSection";
import { getBlogPage } from "@/lib/blog";

export const revalidate = 600;

export async function generateMetadata({ params }) {
  const { page } = await params;
  return {
    title: `Icecube Digital Blog Page ${page}: eCommerce and SEO Articles`,
    description: `Icecube Digital blog page ${page} continues the full archive, newest first. Our posts cover eCommerce, web design, SEO and digital marketing. Pick your next read.`,
    alternates: { canonical: canonicalUrl(`/blog/page/${page}/`) },
  };
}

export default async function BlogPaginatedPage({ params }) {
  const { page: pageParam } = await params;
  const pageNum = Number(pageParam);

  // Page 1 is the canonical /blog/ — anything invalid 404s.
  if (!Number.isInteger(pageNum) || pageNum < 2) notFound();

  const { posts, page, totalPages } = await getBlogPage(pageNum);
  if (!posts.length || pageNum > totalPages) notFound();

  return (
    <>
      <Header />
      <main>
        <BlogListing posts={posts} page={page} totalPages={totalPages} />
        <GetQuoteSection />
      </main>
      <Footer />
    </>
  );
}
