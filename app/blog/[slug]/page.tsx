import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageShell } from "@/components/page-shell";
import {
  formatDate,
  getAllPostSlugs,
  getPostBySlug,
} from "@/lib/blog";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return { title: "Article not found — stockpost.ai" };
  }
  return {
    title: `${post.title} — stockpost.ai`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  // schema.org Article JSON-LD for richer search results. Mirrors the
  // frontmatter so editing a post automatically updates the structured
  // data alongside the visible page.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: "Oliver Widmer",
    },
    publisher: {
      "@type": "Organization",
      name: "stockpost.ai",
      url: "https://stockpost.ai",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://stockpost.ai/blog/${post.slug}`,
    },
    articleSection: post.category,
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        // JSON.stringify is safe here — frontmatter values are static
        // strings authored by us, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="border-b border-line">
        <div className="container py-12 lg:py-16">
          <div className="mx-auto max-w-[720px]">
            <Link
              href="/blog"
              className="text-[13px] text-secondary hover:text-navy"
            >
              ← Back to the blog
            </Link>
            <div className="mt-8 text-[11px] uppercase tracking-[0.22em] text-gold">
              {post.category}
            </div>
            <h1 className="mt-4 font-serif text-[34px] leading-[1.12] text-navy sm:text-[44px]">
              {post.title}
            </h1>
            <p className="mt-6 text-[13px] text-secondary">
              {formatDate(post.date)} · {post.readingTime}
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container py-10 sm:py-14 lg:py-20">
          <article
            className="blog-article mx-auto max-w-[720px]"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          <div className="mx-auto mt-16 max-w-[720px] rounded-xl border border-gold/30 bg-gold/5 p-8 text-center">
            <h2 className="font-serif text-[24px] leading-tight text-navy sm:text-[28px]">
              Convinced? Try stockpost.ai{" "}
              <span className="italic">free for 30 days</span>.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/80">
              30-day free trial. Cancel anytime.
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-gold-dark"
            >
              Get started
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
