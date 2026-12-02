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
    <section className="relative bg-white text-ink pt-44 sm:pt-48 md:pt-52 pb-4">
      <Container>
        <div className="mx-auto w-full max-w-[1280px]">
          {/* Top Breadcrumb + Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium"
            >
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
              <span className="text-slate-300">&gt;</span>
              <Link href="/blogs" className="hover:text-accent transition-colors">
                Blogs
              </Link>
              <span className="text-slate-300">&gt;</span>
              <span className="text-slate-800 font-semibold truncate max-w-[220px] sm:max-w-[460px]">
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
        </div>
      </Container>
    </section>
  );
}
