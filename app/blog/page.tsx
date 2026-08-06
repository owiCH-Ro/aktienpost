import type { Metadata } from "next";
import Link from "next/link";

import { PageShell } from "@/components/page-shell";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — stockpost.ai",
  description:
    "A blog about algorithmic investing, rules-based trading strategies and the US stock market. Knowledge for everyday investors.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <PageShell>
      <section className="border-b border-line">
        <div className="container py-10 sm:py-16 lg:py-20">
          <span className="eyebrow">Blog</span>
          <h1 className="mt-6 font-serif text-[30px] leading-[1.1] text-navy sm:text-[42px] sm:leading-[1.08] lg:text-[54px]">
            Blog — <span className="italic">knowledge for everyday investors</span>.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-secondary sm:text-lg">
            Regular articles on investment strategies, markets and the US
            stock market.
          </p>
        </div>
      </section>

      <section>
        <div className="container py-10 sm:py-14 lg:py-20">
          {posts.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-xl border border-line bg-white p-10 text-center">
              <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                Coming soon
              </div>
              <h2 className="mt-4 font-serif text-[28px] leading-tight text-navy sm:text-[32px]">
                Our first articles are{" "}
                <span className="italic">coming soon</span>.
              </h2>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="flex flex-col rounded-xl border border-line bg-cream-dark/30 p-7 transition-colors hover:border-gold/40"
                >
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    {post.category}
                  </div>
                  <h2 className="mt-4 font-serif text-[24px] leading-tight text-navy sm:text-[26px]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-gold"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/80">
                    {post.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[13px] text-secondary">
                    <span>
                      {formatDate(post.date)} · {post.readingTime}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-medium text-gold hover:text-gold-dark"
                    >
                      Read more →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
