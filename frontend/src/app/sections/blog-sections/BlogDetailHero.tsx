"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import Container from "@/app/ui/Container";
import { BlogPost } from "@/data/blog-data";

export default function BlogDetailHero({ post }: { post: BlogPost }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#faf9f6] via-white to-white text-ink pt-44 sm:pt-48 md:pt-52 pb-10 sm:pb-12 border-b border-line/70">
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
        <div className="mx-auto w-full max-w-[900px]">
          {/* Top Breadcrumb + Back Link */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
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
              <span className="text-slate-800 font-semibold truncate max-w-[200px] sm:max-w-[360px]">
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

          {/* Category Chip */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-orange-50 px-3.5 py-1.5 text-xs font-bold text-orange-700">
              <Tag size={12} className="text-accent" />
              {post.category}
            </span>
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-2xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.15] text-slate-900 mb-6"
          >
            {post.title}
          </motion.h1>

          {/* Meta Bar & Author Info */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200/80 bg-white/70 px-1 py-4 text-xs sm:text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-brand flex items-center justify-center font-bold text-sm text-white shadow-sm">
                {post.author.name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">{post.author.name}</div>
                <div className="text-xs text-slate-500">{post.author.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                <Calendar size={14} className="text-accent" /> {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                <Clock size={14} className="text-amber-500" /> {post.readTime}
              </span>
            </div>
          </div>

          {/* Cover Image */}
          <div className="relative mt-8 aspect-[16/9] sm:h-[380px] md:h-[460px] w-full rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-100 shadow-xl shadow-slate-900/5">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
