"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  HelpCircle,
  Share2,
  Check,
  Sparkles,
} from "lucide-react";
import Container from "@/app/ui/Container";
import { BlogPost } from "@/data/blog-data";

export default function BlogDetailHero({ post }: { post: BlogPost }) {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#faf9f6] via-white to-white text-ink pt-44 sm:pt-48 md:pt-52 pb-10 sm:pb-14 border-b border-line/70">
      {/* Subtle warm ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 bg-[radial-gradient(#0000000a_1px,transparent_1px)] [background-size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-orange-400/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-20 h-72 w-72 rounded-full bg-amber-300/10 blur-[110px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto w-full max-w-[1360px]">
          {/* Top Breadcrumb + Back Link */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium"
            >
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <Link href="/blogs" className="hover:text-accent transition-colors">
                Blogs
              </Link>
              <span className="text-slate-300">/</span>
              <span className="text-slate-800 font-semibold truncate max-w-[200px] sm:max-w-[380px]">
                {post.title}
              </span>
            </nav>

            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs hover:border-accent/50 hover:text-accent transition-colors"
            >
              <ArrowLeft size={13} />
              All Articles
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
            {/* Left: Editorial Title, Excerpt & Meta */}
            <div>
              {/* Category + Featured Badges */}
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-orange-50 px-3.5 py-1.5 text-xs font-bold text-orange-700">
                  <Tag size={12} className="text-accent" />
                  {post.category}
                </span>
                {post.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                    <Sparkles size={12} className="text-amber-500" />
                    Featured Guide
                  </span>
                )}
              </div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-heading text-2xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-extrabold tracking-tight leading-[1.12] text-slate-900 mb-4"
              >
                {post.title}
              </motion.h1>

              {/* Lead Excerpt */}
              {post.excerpt && (
                <p className="max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed mb-7">
                  {post.excerpt}
                </p>
              )}

              {/* Meta Bar & Author Info */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/95 px-4 sm:px-5 py-3.5 text-xs sm:text-sm text-slate-600 shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-brand flex items-center justify-center font-bold text-base text-white shadow-sm ring-2 ring-orange-100">
                    {post.author.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{post.author.name}</div>
                    <div className="text-xs text-slate-500">{post.author.role}</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                    <Calendar size={13} className="text-accent" /> {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                    <Clock size={13} className="text-amber-500" /> {post.readTime}
                  </span>
                  <a
                    href="#blog-faq"
                    className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/80 px-3 py-1.5 text-orange-700 hover:bg-orange-100/70 transition-colors"
                  >
                    <HelpCircle size={13} className="text-accent" /> FAQs
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:border-accent hover:text-accent transition-colors cursor-pointer"
                  >
                    {copied ? <Check size={13} className="text-emerald-600" /> : <Share2 size={13} />}
                    {copied ? "Copied" : "Share"}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Cover Image */}
            <div className="relative aspect-[16/10] lg:aspect-[4/3] w-full rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-100 shadow-xl shadow-slate-900/10">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
              unoptimized
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
            />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
