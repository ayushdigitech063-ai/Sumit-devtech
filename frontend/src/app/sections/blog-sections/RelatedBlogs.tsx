"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import Container from "@/app/ui/Container";
import { BlogPost } from "@/data/blog-data";
import { fetchPublicBlogs, type BlogItem } from "@/lib/blogs-api";

export default function RelatedBlogs({
  currentSlug,
  allPosts,
}: {
  currentSlug: string;
  allPosts: BlogPost[];
}) {
  const [livePosts, setLivePosts] = useState<BlogPost[]>(allPosts);

  useEffect(() => {
    let active = true;
    async function loadLiveBlogs() {
      const res = await fetchPublicBlogs();
      if (!active) return;
      if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
        const mapped: BlogPost[] = res.data.map((b: BlogItem) => ({
          id: b._id,
          slug: b.slug,
          title: b.title,
          excerpt: b.excerpt,
          coverImage: b.coverImage || "/images/projects/case-thumb2.png",
          category: (b.category as BlogPost["category"]) || "Web Development",
          readTime: b.readTime || "5 min read",
          publishedAt: new Date(b.createdAt).toLocaleDateString([], {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          featured: b.featured,
          author: {
            name: b.authorName || "Sumit Kumar",
            role: b.authorRole || "Lead Solutions Architect",
            avatar: "/images/team/member-1.png",
          },
          tags: b.tags || ["Technology"],
          content: {
            introduction: b.excerpt,
            sections: [{ heading: "Overview", paragraphs: [b.content] }],
            conclusion: "For customized architectural consultation, contact Sumit DevTech.",
          },
          faqs: Array.isArray(b.faqs) ? b.faqs : [],
        }));
        setLivePosts(mapped);
      }
    }
    loadLiveBlogs();
    return () => {
      active = false;
    };
  }, []);

  const related = livePosts.filter((p) => p.slug !== currentSlug).slice(0, 3);

  if (related.length === 0) {
    return null;
  }

  const gridClass =
    related.length === 1
      ? "grid-cols-1 max-w-md"
      : related.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-3";

  return (
    <section className="py-16 md:py-20 bg-[#faf9f6] border-t border-line">
      <Container>
        <div className="mx-auto w-full max-w-[1140px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                <i className="h-0.5 w-6 bg-brand" /> Related Articles
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                Keep Reading
              </h2>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-xs sm:text-sm font-bold text-accent hover:border-accent/60 transition-colors"
            >
              Browse All Articles <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className={`grid gap-6 ${gridClass}`}>
            {related.map((post) => (
              <Link
                key={post.id || post.slug}
                href={`/blogs/${post.slug}`}
                className="group rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-300 hover:shadow-xl hover:border-accent/40 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-slate-100 mb-4">
                    <Image
                      src={post.coverImage || "/images/projects/case-thumb2.png"}
                      alt={post.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-700 shadow-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} className="text-accent" />
                      {post.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} className="text-amber-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-extrabold text-slate-900 group-hover:text-accent transition-colors line-clamp-2 mb-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{post.author?.name || "Sumit Kumar"}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-accent group-hover:gap-1.5 transition-all">
                    Read Article <ArrowUpRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

