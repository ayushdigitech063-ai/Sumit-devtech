import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts as fallbackPosts, BlogPost } from "@/data/blog-data";
import {
  BlogDetailHero,
  BlogDetailContent,
  RelatedBlogs,
} from "../../../sections/blog-sections";

const getApiBase = () => {
  const backendUrl = process.env.BACKEND_URL || "";
  if (backendUrl.startsWith("http://") || backendUrl.startsWith("https://")) {
    return `${backendUrl.replace(/\/$/, "")}/api`;
  }
  const envUrl = process.env.NEXT_PUBLIC_API_URL || "";
  if (envUrl.startsWith("http://") || envUrl.startsWith("https://")) {
    return envUrl.replace(/\/$/, "");
  }
  return process.env.NODE_ENV === "production"
    ? "http://127.0.0.1:5000/api"
    : "http://localhost:5000/api";
};

const mapApiBlogToPost = (b: any): BlogPost => ({
  id: b._id,
  slug: b.slug,
  title: b.title,
  excerpt: b.excerpt,
  coverImage: b.coverImage || "/images/projects/case-thumb2.png",
  category: b.category,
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
    sections: [
      {
        heading: "Overview",
        paragraphs: [b.content],
      },
    ],
    conclusion: "For customized architectural consultation, contact Sumit DevTech.",
  },
  faqs: Array.isArray(b.faqs)
    ? b.faqs
        .map((f: any) => ({
          question: String(f?.question || "").trim(),
          answer: String(f?.answer || "").trim(),
        }))
        .filter((f: { question: string; answer: string }) => f.question && f.answer)
    : [],
});

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const apiBase = getApiBase();
    const res = await fetch(`${apiBase}/blogs/detail/${slug}`, {
      next: { revalidate: 60 },
    }).catch(() => null);
    if (res && res.ok) {
      const result = await res.json().catch(() => null);
      if (result?.success && result.data) {
        return mapApiBlogToPost(result.data);
      }
    }
  } catch {
    // fallback to static posts
  }

  return fallbackPosts.find((p) => p.slug === slug) || null;
}

async function getAllRelatedPosts(): Promise<BlogPost[]> {
  try {
    const apiBase = getApiBase();
    const res = await fetch(`${apiBase}/blogs`, {
      next: { revalidate: 60 },
    }).catch(() => null);
    if (res && res.ok) {
      const result = await res.json().catch(() => null);
      if (result?.success && Array.isArray(result.data) && result.data.length > 0) {
        return result.data.map(mapApiBlogToPost);
      }
    }
  } catch {
    // fallback to static posts when backend is unavailable
  }
  return fallbackPosts;
}

export function generateStaticParams() {
  return fallbackPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Sumit DevTech`,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      title: `${post.title} | Sumit DevTech`,
      description: post.excerpt,
      url: `https://sumitdevtech.com/blogs/${slug}`,
      siteName: "Sumit DevTech",
      type: "article",
      images: [{ url: post.coverImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Sumit DevTech`,
      description: post.excerpt,
    },
  };
}

async function BlogDetailShell({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, relatedPosts] = await Promise.all([
    getPost(slug),
    getAllRelatedPosts(),
  ]);

  if (!post) notFound();

  return (
    <>
      <BlogDetailHero post={post} />
      <BlogDetailContent post={post} />
      <RelatedBlogs currentSlug={slug} allPosts={relatedPosts} />
    </>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-48 pb-16 px-4">
          <div className="mx-auto max-w-[900px] space-y-6 animate-pulse">
            <div className="h-4 w-48 rounded bg-slate-200" />
            <div className="h-10 w-3/4 rounded-xl bg-slate-200" />
            <div className="h-72 sm:h-96 w-full rounded-3xl bg-slate-100" />
          </div>
        </div>
      }
    >
      <BlogDetailShell params={params} />
    </Suspense>
  );
}
