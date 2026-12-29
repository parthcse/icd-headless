import { notFound } from "next/navigation";
import { canonicalUrl } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GetQuoteSection from "@/components/home/GetQuoteSection";
import BlogCard from "@/components/blog/BlogCard";
import BlogPagination from "@/components/blog/BlogPagination";
import AuthorProfileCard from "@/components/blog/AuthorProfileCard";
import JsonLd from "@/components/common/JsonLd";
import { getAuthorPage } from "@/lib/blog";
import { getAuthorInfo } from "@/lib/authors";
import { stripHtml } from "@/lib/wp-text";
import { buildAuthor } from "@/lib/article-schema";
import { buildPageGraph } from "@/lib/page-graph";

export const revalidate = 600;

const AUTHOR_PER_PAGE = 16;

// Optional catch-all: undefined → page 1, ["page","2"] → page 2.
function parsePage(seg) {
  if (!seg || seg.length === 0) return 1;
  if (seg.length === 2 && seg[0] === "page") {
    const n = Number(seg[1]);
    return Number.isInteger(n) && n >= 2 ? n : null;
  }
  return null;
}

export async function generateMetadata({ params }) {
  const { author, page } = await params;
  const info = getAuthorInfo(author);
  const pageNo = Array.isArray(page) && page[1] ? page[1] : null;
  const meta = pageNo
    ? {
        title: `Articles by ${info.name}, Page ${pageNo} | Icecube Digital Blog`,
        description: `Articles by ${info.name}, page ${pageNo}, continue the archive from newest to oldest.${info.seo ? ` ${info.seo.pagedTopics}` : ""}`,
      }
    : info.seo
      ? { title: info.seo.title, description: info.seo.description }
      : { title: `Posts by ${info.name} | Icecube Digital Blog` };
  return {
    ...meta,
    alternates: {
      canonical: canonicalUrl(pageNo ? `/blog/author/${author}/page/${pageNo}/` : `/blog/author/${author}/`),
    },
  };
}

export default async function AuthorArchivePage({ params }) {
  const { author, page } = await params;
  const pageNum = parsePage(page);
  if (pageNum === null) notFound();

  const data = await getAuthorPage(author, pageNum, AUTHOR_PER_PAGE);
  if (!data || !data.posts.length || pageNum > data.totalPages) notFound();

  const info = getAuthorInfo(author, stripHtml(data.author.name));
  const bio = info.bio || stripHtml(data.author.description);
  const basePath = `/blog/author/${author}/`;

  return (
    <>
      <Header />
      <main>
        <section className="common-top-banner full-section relative border-t-0 pt-28 pb-14 xl:pt-40 xl:pb-20">
          <div className="absolute inset-0">
            <img className="h-full w-full object-cover" aria-hidden="true" src="/assets/photos/home-banner-bg.png" alt="" fetchPriority="high" />
            <span className="common-top-banner-overlay" />
          </div>
          <div className="container relative z-10 mx-auto max-w-3xl text-center animate fadeUp">
            <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-primary">Author</p>
            <h1 className="font-semibold leading-tight">{info.name}</h1>
          </div>
        </section>

        <section className="blog-author-section full-section">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[320px_1fr] xl:gap-12">
              {/* Left — sticky author profile */}
              <aside>
                <div className="lg:sticky lg:top-28">
                  <AuthorProfileCard info={info} />
                </div>
              </aside>

              {/* Right — about + articles + pagination */}
              <div className="min-w-0">
                {bio && (
                  <div className="mb-10 animate fadeUp">
                    <h2 className="font-30 mb-3 font-semibold">About {info.name}</h2>
                    <p className="leading-relaxed text-white/80">{bio}</p>
                  </div>
                )}

                <h3 className="font-30 mb-6 font-semibold">Articles</h3>
                <div className="grid animate fadeUp gap-6 sm:grid-cols-2">
                  {data.posts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>

                <BlogPagination page={data.page} totalPages={data.totalPages} basePath={basePath} />
              </div>
            </div>
          </div>
        </section>

        <GetQuoteSection />
      </main>
      {pageNum === 1 && (
        <JsonLd
          data={buildPageGraph({
            type: "ProfilePage",
            uri: basePath,
            name: info.seo?.title || `Posts by ${info.name} | Icecube Digital Blog`,
            description: info.seo?.description,
            crumbs: [["Blog", "/blog/"], [info.name]],
            mainEntity: buildAuthor({ name: info.name, slug: author }),
          })}
        />
      )}
      <Footer />
    </>
  );
}
