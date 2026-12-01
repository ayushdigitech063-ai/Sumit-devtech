"use client";

import React, { useState } from "react";
import { Quote, CheckCircle2, Share2, Check } from "lucide-react";
import Container from "@/app/ui/Container";
import { BlogPost } from "@/data/blog-data";

const hasHtmlTags = (value: string) => /<[a-z][\s\S]*>/i.test(value);
const hasHeadingTags = (value: string) => /<h[1-6][\s\S]*>/i.test(value);

export default function BlogDetailContent({ post }: { post: BlogPost }) {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <Container>
        <div className="mx-auto w-full max-w-[860px]">
          {/* Article Introduction */}
          <div className="rounded-2xl border border-line/80 bg-[#faf9f6] p-6 sm:p-7 text-base sm:text-lg text-slate-800 font-medium leading-relaxed mb-10">
            {post.content.introduction}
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
                <div key={idx} className="space-y-4">
                  {!hideGenericHeading && (
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs.map((p, pIdx) =>
                    hasHtmlTags(p) ? (
                      <div
                        key={pIdx}
                        className="text-base sm:text-[17px] text-slate-600 leading-relaxed space-y-4 [&_h1]:font-heading [&_h1]:text-2xl [&_h1]:sm:text-3xl [&_h1]:font-extrabold [&_h1]:text-slate-900 [&_h1]:mt-8 [&_h1]:mb-3 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:font-extrabold [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:sm:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_blockquote]:rounded-2xl [&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:bg-orange-50/70 [&_blockquote]:p-5 [&_blockquote]:font-semibold [&_blockquote]:text-slate-800 [&_blockquote]:italic [&_a]:text-accent [&_a]:underline [&_pre]:rounded-xl [&_pre]:bg-slate-100 [&_pre]:p-4 [&_pre]:text-sm [&_pre]:overflow-x-auto"
                        dangerouslySetInnerHTML={{ __html: p }}
                      />
                    ) : (
                      <p key={pIdx} className="text-base sm:text-[17px] text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    )
                  )}

                  {/* Key Takeaways Card */}
                  {sec.keyTakeaways && sec.keyTakeaways.length > 0 && (
                    <div className="my-6 rounded-2xl border border-orange-200/70 bg-orange-50/50 p-6">
                      <div className="font-bold text-xs sm:text-sm uppercase tracking-wider text-orange-700 mb-3">
                        Key Takeaways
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
                    <blockquote className="my-8 rounded-2xl border-l-4 border-accent bg-orange-50/60 p-6 sm:p-8">
                      <Quote size={26} className="text-accent mb-2 opacity-60" />
                      <p className="font-heading text-lg sm:text-xl font-bold text-slate-900 italic leading-snug">
                        &ldquo;{sec.quote}&rdquo;
                      </p>
                    </blockquote>
                  )}
                </div>
              );
            })}
          </div>

          {/* Conclusion */}
          <div className="mt-12 rounded-3xl border border-line bg-[#faf9f6] p-7 sm:p-8">
            <h3 className="font-heading text-xl font-extrabold text-slate-900 mb-2.5">
              Final Perspective
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">{post.content.conclusion}</p>
          </div>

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
        </div>
      </Container>
    </section>
  );
}
