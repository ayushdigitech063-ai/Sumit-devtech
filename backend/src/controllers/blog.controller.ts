import { Request, Response } from "express";
import { Blog } from "../models/Blog";

const INITIAL_BLOGS = [
  {
    title: "Mastering Next.js 15: Architectural Patterns for Sub-Second Web Applications",
    slug: "nextjs-15-enterprise-performance-guide",
    excerpt: "A deep technical dive into Partial Prerendering (PPR), React Server Components streaming, and edge caching strategies that deliver flawless enterprise UX.",
    content: "Next.js 15 represents a quantum leap in full-stack JavaScript capabilities, bridging the divide between dynamic real-time data streaming and static CDN edge delivery. Understanding these primitives enables modern engineering teams to achieve sub-second LCP scores while maintaining complex interactive state.",
    coverImage: "/images/projects/case-thumb2.png",
    category: "Web Development",
    readTime: "6 min read",
    authorName: "Sumit Kumar",
    authorRole: "Lead Solutions Architect",
    featured: true,
    published: true,
    tags: ["Next.js", "React", "Performance", "Web Architecture"],
    faqs: [
      {
        question: "What makes Next.js 15 faster than traditional React SPAs?",
        answer: "Next.js 15 renders React Server Components on the server, streams HTML immediately via Suspense, and caches static shells at the CDN edge, significantly reducing JavaScript bundle size and improving Core Web Vitals.",
      },
      {
        question: "When should an enterprise use Partial Prerendering (PPR)?",
        answer: "PPR is ideal for pages that combine fast static layouts—like headers, hero banners, and product shells—with personalized or real-time sections such as user dashboards, live pricing, or inventory feeds.",
      },
      {
        question: "Can existing Next.js applications upgrade incrementally to these patterns?",
        answer: "Yes. Teams can adopt App Router routes, Server Components, and granular caching route-by-route without rewriting their entire frontend codebase at once.",
      },
      {
        question: "How does React Server Components streaming improve Core Web Vitals?",
        answer: "Streaming allows critical above-the-fold UI to paint immediately while slower database queries resolve asynchronously, sharply lowering Time to First Byte and Largest Contentful Paint.",
      },
      {
        question: "Does edge caching work well for SEO-heavy enterprise websites?",
        answer: "Yes. Cached static shells serve search crawlers instant HTML with complete metadata and schema markup while keeping dynamic widgets fresh via background revalidation.",
      },
    ],
  },
  {
    title: "Zero-Trust Cloud Architecture: Hardening Next-Gen DevOps Pipelines",
    slug: "zero-trust-cloud-architecture-devops",
    excerpt: "Why traditional perimeter security fails in distributed microservices and how cryptographic identity, mutual TLS, and automated policy engines establish absolute integrity.",
    content: "The concept of corporate firewall perimeters has dissolved into distributed multi-cloud clusters and remote edge runtimes. Zero-trust architecture assumes breach by default, requiring continuous programmatic verification of cryptographic identity across every microservice hop.",
    coverImage: "/images/projects/case-thumb4.png",
    category: "Cybersecurity",
    readTime: "8 min read",
    authorName: "Security Team",
    authorRole: "Infrastructure & Security",
    featured: true,
    published: true,
    tags: ["DevOps", "Cloud", "Cybersecurity", "Zero Trust"],
    faqs: [
      {
        question: "What is Zero-Trust Architecture in cloud DevOps?",
        answer: "Zero-Trust Architecture treats every network request—internal or external—as untrusted until identity, device posture, and least-privilege permissions are cryptographically verified.",
      },
      {
        question: "How does OpenID Connect (OIDC) improve CI/CD pipeline security?",
        answer: "OIDC replaces long-lived static cloud credentials with short-lived, scoped tokens issued dynamically per deployment workflow, eliminating the risk of leaked static keys.",
      },
      {
        question: "Why are edge WAF rules important alongside mutual TLS?",
        answer: "Edge Web Application Firewalls block automated bots, credential stuffing, and malformed payloads before traffic ever reaches backend microservices.",
      },
      {
        question: "Does Zero-Trust slow down engineering deployment velocity?",
        answer: "When implemented through automated policy engines and OIDC federation, Zero-Trust actually speeds up secure releases by removing manual credential approvals.",
      },
      {
        question: "How can growing teams start migrating to Zero-Trust DevOps?",
        answer: "Start by replacing static secrets with OIDC, enabling least-privilege IAM roles, adding automated SAST scans in pull requests, and enforcing edge rate limiting.",
      },
    ],
  },
];

// Helper to normalize FAQ pairs from request body
const sanitizeFaqs = (rawFaqs: unknown) => {
  if (!Array.isArray(rawFaqs)) return [];
  return rawFaqs
    .map((item: any) => ({
      question: String(item?.question || "").trim(),
      answer: String(item?.answer || "").trim(),
    }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0);
};

// Helper to generate slug
const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Public: Get all published blogs
export const getBlogs = async (req: Request, res: Response) => {
  try {
    const count = await Blog.countDocuments();
    if (count === 0) {
      await Blog.insertMany(INITIAL_BLOGS);
    }

    const { category, search, tag } = req.query;
    const query: any = { published: true };

    if (category && category !== "All" && category !== "All Articles") {
      query.category = category;
    }
    if (tag) {
      query.tags = tag;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
      ];
    }

    const blogs = await Blog.find(query).sort({ createdAt: -1 }).lean();
    return res.json({ success: true, data: blogs });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Public: Get single blog by slug
export const getBlogBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const blog = await Blog.findOne({ slug }).lean();
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    return res.json({ success: true, data: blog });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Get all blogs (including drafts)
export const getAdminBlogs = async (_req: Request, res: Response) => {
  try {
    const count = await Blog.countDocuments();
    if (count === 0) {
      await Blog.insertMany(INITIAL_BLOGS);
    }

    const blogs = await Blog.find().sort({ createdAt: -1 }).lean();
    return res.json({ success: true, data: blogs });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Create new blog
export const createBlog = async (req: Request, res: Response) => {
  try {
    const { title, excerpt, content, category, coverImage, readTime, authorName, authorRole, featured, published, tags, faqs } = req.body;

    if (!title || !content) {
      return res.status(400).json({ success: false, message: "Title and content are required." });
    }

    let slug = slugify(title);
    const existing = await Blog.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const blog = await Blog.create({
      title,
      slug,
      excerpt: excerpt || title,
      content,
      category: category || "Web Development",
      coverImage: coverImage || "/images/projects/case-thumb2.png",
      readTime: readTime || "5 min read",
      authorName: authorName || "Sumit Kumar",
      authorRole: authorRole || "Lead Solutions Architect",
      featured: featured === true || featured === "true",
      published: published !== false && published !== "false",
      tags: Array.isArray(tags) ? tags : typeof tags === "string" ? tags.split(",").map((t: string) => t.trim()) : ["Web Development"],
      faqs: sanitizeFaqs(faqs),
    });

    return res.status(201).json({ success: true, message: "Blog created successfully.", data: blog });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Update blog
export const updateBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (updateData.title && !updateData.slug) {
      updateData.slug = slugify(updateData.title);
    }
    if (typeof updateData.tags === "string") {
      updateData.tags = updateData.tags.split(",").map((t: string) => t.trim());
    }
    if (updateData.faqs !== undefined) {
      updateData.faqs = sanitizeFaqs(updateData.faqs);
    }

    const blog = await Blog.findByIdAndUpdate(id, updateData, { new: true });
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    return res.json({ success: true, message: "Blog updated successfully.", data: blog });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Delete blog
export const deleteBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Blog.findByIdAndDelete(id);
    return res.json({ success: true, message: "Blog deleted successfully." });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
