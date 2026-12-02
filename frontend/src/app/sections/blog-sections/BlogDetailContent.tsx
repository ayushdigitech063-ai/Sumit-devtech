"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Quote,
  CheckCircle2,
  Share2,
  Check,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Sparkles,
  ListChecks,
  ChevronDown,
  Calendar,
  Clock,
  Tag,
  Lightbulb,
  List,
} from "lucide-react";
import Container from "@/app/ui/Container";
import { BlogFaq, BlogPost } from "@/data/blog-data";

const hasHtmlTags = (value: string) => /<[a-z][\s\S]*>/i.test(value);
const hasHeadingTags = (value: string) => /<h[1-6][\s\S]*>/i.test(value);

function buildDefaultBlogFaqs(post: BlogPost): BlogFaq[] {
  const topic = post.category || "Web Development";
  return [
    {
      question: `How can ${topic} strategies from "${post.title}" help my business?`,
      answer: `Applying structured ${topic.toLowerCase()} engineering improves site speed, Google search visibility, and user conversion rates while keeping ongoing maintenance predictable and scalable.`,
    },
    {
      question: `How does Sumit DevTech implement ${topic} solutions for clients?`,
      answer: `Our engineering team audits your existing platform, maps milestone-based deliverables, and builds production-ready architectures with full technical SEO, responsive UI, and post-launch support.`,
    },
    {
      question: `How long does it typically take to see measurable results from ${topic}?`,
      answer: `Most businesses notice immediate speed, UX, and conversion improvements at launch, while organic SEO authority and search rankings typically compound steadily over 4 to 12 weeks.`,
    },
    {
      question: `Are these ${topic.toLowerCase()} practices mobile-friendly and SEO-ready?`,
      answer: `Yes. Every implementation follows mobile-first design standards, Core Web Vitals optimization, semantic HTML structure, and schema markup so your site performs well across all devices.`,
    },
    {
      question: `What does the pricing or project scope usually depend on?`,
      answer: `Project pricing depends on custom design complexity, third-party API integrations, content volume, and performance goals. We provide clear, itemized proposals with zero hidden charges.`,
    },
    {
      question: `Can I request a custom consultation or audit related to this article?`,
      answer: `Yes! You can schedule a free 1-on-1 discovery call with our architects to review your goals, timeline, and recommended tech stack before starting development.`,
    },
  ];
}

export default function BlogDetailContent({ post }: { post: BlogPost }) {
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setScrollProgress(progress);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const faqs: BlogFaq[] =
    post.faqs && post.faqs.length > 0 ? post.faqs : buildDefaultBlogFaqs(post);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("open-quote-modal"));
    }
  };

  return (
    <section className="pt-2 pb-14 md:pb-20 bg-white">
      {/* Top Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Structured FAQ JSON-LD for Google Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <div className="mx-auto w-full max-w-[1280px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 items-start">
          {/* Main Reading Column */}
          <article className="min-w-0 w-full overflow-x-clip">
            {/* Category Pill */}
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-orange-50 px-3.5 py-1 text-xs font-bold text-orange-700">
                <Tag size={12} className="text-accent" />
                {post.category}
              </span>
              {post.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                  <Sparkles size={12} className="text-amber-500" />
                  Featured Guide
                </span>
              )}
            </div>

            {/* Article Title */}
            <h1 className="font-heading text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15] text-slate-900 mb-5">
              {post.title}
            </h1>

            {/* Compact Meta Bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-[#faf9f6] px-4 py-3 text-xs sm:text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand flex items-center justify-center font-bold text-sm text-white shadow-sm">
                  {post.author.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm leading-tight">{post.author.name}</div>
                  <div className="text-xs text-slate-500">{post.author.role}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} className="text-accent" /> {post.publishedAt}
                </span>
                <span className="text-slate-300">|</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} className="text-amber-500" /> {post.readTime}
                </span>
                <span className="text-slate-300">|</span>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-accent transition-colors cursor-pointer"
                >
                  {copied ? <Check size={13} className="text-emerald-600" /> : <Share2 size={13} />}
                  {copied ? "Copied" : "Share"}
                </button>
              </div>
            </div>

            {/* Cover Image */}
            <div className="relative mb-8 aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100 shadow-md">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                unoptimized
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 840px"
              />
            </div>

            {/* Article Introduction / Overview Box */}
            <div className="rounded-3xl border border-orange-200/70 bg-gradient-to-br from-[#faf9f6] via-white to-orange-50/40 p-6 sm:p-7 mb-10 shadow-2xs">
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-700">
                <BookOpen size={14} className="text-accent" />
                <span>Article Summary</span>
              </div>
              <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
                {post.content.introduction}
              </p>
            </div>

            {/* Article Sections */}
            <div className="space-y-10">
              {post.content.sections.map((sec, idx) => {
                const singleRichHtml =
                  sec.paragraphs.length === 1 && hasHtmlTags(sec.paragraphs[0]);
                const hideGenericHeading =
                  singleRichHtml &&
                  sec.heading === "Overview" &&
                  hasHeadingTags(sec.paragraphs[0]);

                return (
                  <div
                    key={idx}
                    id={`section-${idx + 1}`}
                    className="space-y-5 scroll-mt-32"
                  >
                    {!hideGenericHeading && (
                      <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight border-l-4 border-accent pl-4">
                        {sec.heading}
                      </h2>
                    )}

                    {sec.paragraphs.map((p, pIdx) =>
                      hasHtmlTags(p) ? (
                        <div
                          key={pIdx}
                          className="text-base sm:text-[17px] text-slate-700 leading-[1.82] space-y-4 [&_h1]:font-heading [&_h1]:text-2xl [&_h1]:sm:text-3xl [&_h1]:font-extrabold [&_h1]:text-slate-900 [&_h1]:mt-8 [&_h1]:mb-3 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:font-extrabold [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:sm:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:leading-[1.82] [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_blockquote]:rounded-2xl [&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:bg-orange-50/70 [&_blockquote]:p-5 [&_blockquote]:font-semibold [&_blockquote]:text-slate-800 [&_blockquote]:italic [&_a]:text-accent [&_a]:underline [&_img]:rounded-2xl [&_img]:my-6 [&_img]:shadow-md [&_pre]:rounded-xl [&_pre]:bg-slate-100 [&_pre]:p-4 [&_pre]:text-sm [&_pre]:overflow-x-auto"
                          dangerouslySetInnerHTML={{ __html: p }}
                        />
                      ) : (
                        <p key={pIdx} className="text-base sm:text-[17px] text-slate-700 leading-[1.82]">
                          {p}
                        </p>
                      )
                    )}

                    {/* Key Takeaways Card */}
                    {sec.keyTakeaways && sec.keyTakeaways.length > 0 && (
                      <div className="my-6 rounded-2xl border border-orange-200/80 bg-orange-50/55 p-6 shadow-2xs">
                        <div className="flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider text-orange-700 mb-3">
                          <ListChecks size={16} className="text-accent" />
                          <span>Key Takeaways</span>
                        </div>
                        <ul className="space-y-2.5">
                          {sec.keyTakeaways.map((item, iIdx) => (
                            <li key={iIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800">
                              <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Styled Pull Quote */}
                    {sec.quote && (
                      <blockquote className="my-8 rounded-2xl border-l-4 border-accent bg-gradient-to-r from-orange-50/80 to-amber-50/30 p-6 sm:p-8 shadow-2xs">
                        <Quote size={26} className="text-accent mb-2 opacity-70" />
                        <p className="font-heading text-lg sm:text-xl font-bold text-slate-900 italic leading-snug">
                          &ldquo;{sec.quote}&rdquo;
                        </p>
                      </blockquote>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Conclusion & Author Note */}
            <div className="mt-12 rounded-3xl border border-line bg-[#faf9f6] p-6 sm:p-8">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-line px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-700 mb-3">
                <Sparkles size={12} className="text-accent" />
                Final Perspective
              </div>
              <p className="text-base text-slate-700 leading-relaxed">{post.content.conclusion}</p>

              <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-brand flex items-center justify-center font-bold text-sm text-white shadow-sm">
                    {post.author.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Written by {post.author.name}</div>
                    <div className="text-xs text-slate-500">{post.author.role} • Sumit DevTech</div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
                >
                  Discuss This Topic <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Dedicated Blog FAQ Section — H2 heading, H3 questions, Paragraph answers */}
            <section
              id="blog-faq"
              aria-labelledby="blog-faq-heading"
              className="mt-12 scroll-mt-32 rounded-3xl border border-slate-200/90 bg-gradient-to-b from-[#faf9f6] via-white to-white p-6 sm:p-9 shadow-sm"
            >
              <div className="mb-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-700 mb-3">
                  <HelpCircle size={13} className="text-accent" />
                  Questions &amp; Answers
                </span>

                <h2
                  id="blog-faq-heading"
                  className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
                >
                  Frequently Asked <span className="text-accent">Questions</span>
                </h2>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const answerId = `blog-faq-answer-${idx}`;
                  const buttonId = `blog-faq-trigger-${idx}`;

                  return (
                    <div
                      key={idx}
                      className={`group overflow-hidden rounded-2xl border transition-all duration-200 ${
                        isOpen
                          ? "border-orange-300 bg-white shadow-md shadow-orange-500/5"
                          : "border-slate-200/90 bg-white hover:border-orange-200 shadow-2xs"
                      }`}
                    >
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                          <span
                            className={`mt-0.5 sm:mt-0 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-extrabold transition-colors ${
                              isOpen
                                ? "bg-brand border-transparent text-white"
                                : "bg-orange-50 border-orange-200 text-orange-700"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h3
                            className={`font-heading text-base sm:text-lg font-bold leading-snug transition-colors m-0 ${
                              isOpen
                                ? "text-orange-700"
                                : "text-slate-900 group-hover:text-orange-700"
                            }`}
                          >
                            {faq.question}
                          </h3>
                        </div>

                        <ChevronDown
                          size={20}
                          className={`shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-accent" : "text-slate-400 group-hover:text-accent"
                          }`}
                        />
                      </button>

                      <div
                        id={answerId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-slate-100 px-5 sm:px-6 pb-5 sm:pb-6 pt-4 sm:pl-[62px]">
                            <p className="text-sm sm:text-[15.5px] text-slate-600 leading-relaxed m-0">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Tags & Share */}
            <div className="mt-10 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tags:</span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-50 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-accent hover:text-accent transition-colors cursor-pointer"
                >
                  {copied ? <Check size={13} className="text-emerald-600" /> : <Share2 size={13} />}
                  {copied ? "Link Copied!" : "Share Article"}
                </button>
              </div>
            </div>
          </article>

          {/* Sticky Right Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1 relative z-10 w-full">
            {/* 1. About the Author Card */}
            <div className="rounded-2xl border border-orange-200/80 bg-gradient-to-b from-orange-50/60 to-white p-5 shadow-2xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/80 px-3 py-1 text-[11px] font-bold text-orange-700 mb-4">
                <Sparkles size={11} className="text-accent" />
                About the Author
              </span>

              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-full bg-brand flex items-center justify-center font-bold text-base text-white shadow-sm shrink-0">
                  {post.author.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{post.author.name}</div>
                  <div className="text-xs text-slate-500">{post.author.role}</div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                {post.author.name} is a digital strategist with over 8 years of experience in web development and online marketing, helping businesses scale online.
              </p>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand hover:opacity-95 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition"
              >
                <span>Follow on LinkedIn</span>
                <ArrowRight size={13} />
              </a>
            </div>

            {/* 2. Table of Contents Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3.5">
                <List size={16} className="text-accent" />
                <span>Table of Contents</span>
              </div>
              <nav aria-label="Article sections" className="space-y-2">
                {post.content.sections.map((sec, idx) => (
                  <a
                    key={idx}
                    href={`#section-${idx + 1}`}
                    className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-orange-50/70 hover:text-accent transition-colors"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-600">
                      {idx + 1}
                    </span>
                    <span className="truncate">{sec.heading}</span>
                  </a>
                ))}
                <a
                  href="#blog-faq"
                  className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-orange-700 bg-orange-50/60 hover:bg-orange-100/70 transition-colors"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[11px] font-bold text-orange-700">
                    {post.content.sections.length + 1}
                  </span>
                  <span>Frequently Asked Questions</span>
                </a>
              </nav>
            </div>

            {/* 3. Ready to Build Your Website? CTA Card */}
            <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/90 via-blue-50/70 to-white p-5 shadow-sm">
              <h3 className="font-heading text-lg font-extrabold text-slate-900 leading-snug">
                Ready to Build Your Website?
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Get a professional {post.category.toLowerCase()} solution that grows your business.
              </p>

              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  onClick={handleOpenQuote}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand hover:opacity-95 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* 4. Compact FAQ Quick Links Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                <HelpCircle size={16} className="text-accent" />
                <span>Frequently Asked Questions</span>
              </div>
              <div className="space-y-2">
                {faqs.slice(0, 3).map((faq, idx) => (
                  <a
                    key={idx}
                    href="#blog-faq"
                    onClick={() => setOpenFaqIndex(idx)}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-[#faf9f6] px-3 py-2.5 text-xs font-medium text-slate-700 hover:border-orange-200 hover:text-accent transition-colors"
                  >
                    <span className="line-clamp-2">{faq.question}</span>
                    <ChevronRight size={14} className="shrink-0 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
