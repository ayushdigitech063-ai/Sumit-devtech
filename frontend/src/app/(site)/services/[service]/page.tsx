import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchServiceBySlug, fetchServices, type ServiceData } from "@/lib/services-api";
import { fetchSeoByPath } from "@/lib/seo-api";
import {
  HeroSection,
  DesignEcosystemSection,
  ServicesSection,
  ProcessSection,
  StatsSection,
  IndustriesSection,
  FaqSection,
} from "@/app/sections/website-design-section";
import type { ServicePageData } from "@/types/service-page";

import { supportedServices, type ServiceDefinition } from "@/data/locations-data";

interface Props {
  params: Promise<{ service: string }>;
}

const SLUG_ALIASES: Record<string, string> = {
  "seo-services": "digital-marketing-services",
  "web-development": "reactjs-website-development",
  "website-development-services": "reactjs-website-development",
  "ecommerce-development": "ecommerce-website-development",
  "wordpress-development": "wordpress-website-development",
  "ui-ux-designing": "website-design",
  "web-applications": "reactjs-website-development",
};

const DEFAULT_SERVICE_SLUGS = [
  "website-design",
  "php-website-development",
  "reactjs-website-development",
  "wordpress-website-development",
  "shopify-website-development",
  "ecommerce-website-development",
  "dynamic-website-design",
  "responsive-website-design",
  "digital-marketing-services",
  "maintenance-hosting-support",
  "website-maintenance",
  ...supportedServices.map((s) => s.slug),
  ...Object.keys(SLUG_ALIASES),
];

export async function generateStaticParams() {
  try {
    const services = await fetchServices(false);
    if (services && services.length > 0) {
      const dbSlugs = services.map((s) => s.slug);
      const combined = Array.from(new Set([...DEFAULT_SERVICE_SLUGS, ...dbSlugs]));
      return combined.map((slug) => ({ service: slug }));
    }
  } catch {
    // fallback to preset list
  }
  return Array.from(new Set(DEFAULT_SERVICE_SLUGS)).map((slug) => ({ service: slug }));
}

function buildFallbackFromDefinition(def: ServiceDefinition): ServicePageData {
  return {
    hero: {
      badge: `${def.shortName} Experts`,
      title: def.name,
      highlight: "Built for Growth",
      description: def.description,
      chips: def.highlights.slice(0, 4).map((h, i) => ({ id: `chip-${i}`, label: h })),
      primaryCta: { label: "Get Free Consultation", href: "/contact-us" },
      secondaryCta: { label: "Explore Deliverables", href: "#services-section" },
      trustItems: [
        { id: "trust-1", value: "500+", label: "Projects Delivered" },
        { id: "trust-2", value: "98%", label: "Client Retention" },
        { id: "trust-3", value: "24/7", label: "Dedicated Support" },
      ],
    },
    ecosystem: {
      label: "Core Capabilities",
      title: `Our ${def.shortName}`,
      highlight: "Framework",
      text: def.description,
      cards: def.deliverables.map((deliv, i) => ({
        id: `eco-${i}`,
        title: deliv,
        description: `Structured ${deliv.toLowerCase()} engineered for measurable ROI and long-term scalability.`,
        iconName: def.iconName || "Code2",
        badge: i === 0 ? "Core Focus" : undefined,
        colSpan: i % 2 === 0 ? "wide" : "default",
      })),
    },
    services: {
      id: "services-section",
      label: "What's Included",
      title: `${def.shortName} Key`,
      highlight: "Deliverables",
      text: "Every engagement follows transparent milestones, clear metrics, and full ownership.",
      items: def.deliverables.map((deliv, i) => ({
        id: `srv-${i}`,
        number: String(i + 1).padStart(2, "0"),
        title: deliv,
        description: `${def.highlights[i] || def.description}`,
        tags: [def.shortName, "ROI Driven"] as [string, string],
        href: "/contact-us",
      })),
    },
    process: {
      label: "Proven Workflow",
      title: "Our 4-Step",
      highlight: "Process",
      text: "A transparent, milestone-driven execution roadmap from audit to measurable scale.",
      steps: [
        { number: "01", title: "Audit & Discovery", description: "Deep-dive technical and competitor analysis to map high-impact opportunities.", deliverable: "Audit Report" },
        { number: "02", title: "Strategy & Blueprint", description: "Custom roadmap prioritizing quick wins and sustainable long-term performance.", deliverable: "Execution Roadmap" },
        { number: "03", title: "Implementation & QA", description: "Clean execution with strict quality checks and real-time tracking setup.", deliverable: "Production Deployment" },
        { number: "04", title: "Scale & Reporting", description: "Continuous optimization with transparent monthly ROI reporting.", deliverable: "Live Analytics Dashboard" },
      ],
    },
    stats: {
      items: [
        { id: "stat-1", numericValue: 120, suffix: "%", label: "Avg. Growth Boost", subtext: "Within First 6 Months" },
        { id: "stat-2", numericValue: 500, suffix: "+", label: "Clients Served", subtext: "India, UAE & Global" },
        { id: "stat-3", numericValue: 98, suffix: "%", label: "Client Satisfaction", subtext: "Long-Term Partnerships" },
        { id: "stat-4", numericValue: 100, suffix: "%", label: "Full Ownership", subtext: "Zero Lock-In Contracts" },
      ],
    },
    industries: {
      label: "Domain Expertise",
      title: "Tailored For",
      highlight: "Every Industry",
      text: "Proven execution strategies adapted to your business model and target audience.",
      items: [
        { id: "ind-1", title: "B2B & SaaS", description: "High-intent lead generation funnels and authority growth.", metric: "+92%", metricLabel: "Qualified Leads", iconName: "Briefcase" },
        { id: "ind-2", title: "E-Commerce & Retail", description: "Conversion-focused storefronts and organic product visibility.", metric: "3.8x", metricLabel: "Avg. ROAS", iconName: "ShoppingBag" },
        { id: "ind-3", title: "Healthcare & Clinics", description: "Local map pack dominance and appointment funnels.", metric: "Top 3", metricLabel: "Local Rankings", iconName: "HeartPulse" },
        { id: "ind-4", title: "Startups & Enterprises", description: "Scalable architectures engineered for rapid growth.", metric: "99.9%", metricLabel: "Reliability", iconName: "Rocket" },
      ],
    },
    faq: {
      label: "Got Questions?",
      title: `FAQs for ${def.shortName}`,
      highlight: "",
      text: `Common questions about our ${def.shortName.toLowerCase()} deliverables, timelines, and pricing.`,
      items: [
        {
          id: "faq-0",
          question: `How soon can we get started with ${def.shortName}?`,
          answer: "We kick off with a discovery and audit session within 24–48 hours of onboarding and share a clear milestone schedule immediately.",
        },
        {
          id: "faq-1",
          question: "Do we get complete ownership and transparent reporting?",
          answer: "Yes, 100%. All accounts, analytics, source code, and assets remain under your direct ownership with regular progress updates.",
        },
        {
          id: "faq-2",
          question: "Can you customize the package to our budget and goals?",
          answer: "Absolutely. Contact our team for a tailored scope built specifically around your business stage and targets.",
        },
      ],
    },
    cta: {
      badge: "Let's Build Your Vision",
      title: "Ready to Elevate Your",
      highlight: "Brand Online?",
      text: def.description,
      benefits: def.highlights.slice(0, 3),
      buttonText: "Get Free Consultation",
      buttonHref: "/contact-us",
    },
  };
}

function transformToServicePageData(service: ServiceData): ServicePageData {
  return {
    hero: {
      badge: service.badge || "Professional Service",
      title: service.title,
      highlight: service.highlight,
      description: service.description,
      chips: (service.chips || []).map((c, i) => ({ id: c.id || `chip-${i}`, label: c.label })),
      primaryCta: { label: service.ctaButtonText || "Get Free Consultation", href: service.ctaButtonHref || "/contact-us" },
      secondaryCta: { label: "Explore Services", href: "#services-section" },
      trustItems: (service.trustItems || []).map((t, i) => ({ id: t.id || `trust-${i}`, value: t.value, label: t.label })),
    },
    ecosystem: {
      label: service.ecosystemLabel || "Full-Stack Hub",
      title: service.ecosystemTitle || "Our Core Technical",
      highlight: service.ecosystemHighlight || "Ecosystem",
      text: service.ecosystemText || "",
      cards: (service.ecosystemCards || []).map((card, i) => ({
        id: card.id || `card-${i}`,
        title: card.title,
        description: card.description,
        iconName: card.iconName || "Code2",
        badge: card.badge,
        colSpan: card.colSpan,
      })),
    },
    services: {
      id: "services-section",
      label: service.servicesSectionLabel || "Expertise & Services",
      title: service.servicesSectionTitle || "Precision-Engineered",
      highlight: service.servicesSectionHighlight || "Solutions",
      text: service.servicesSectionText || "",
      items: (service.serviceItems || []).map((item, i) => ({
        id: item.id || `srv-${i}`,
        number: item.number || String(i + 1).padStart(2, "0"),
        title: item.title,
        description: item.description,
        tags: [item.tags?.[0] || "Custom", item.tags?.[1] || "Tailored"] as [string, string],
        href: item.href || "/contact-us",
      })),
    },
    process: {
      label: service.processLabel || "Proven Workflow",
      title: service.processTitle || "Our 4-Step",
      highlight: service.processHighlight || "Process",
      text: service.processText || "",
      steps: (service.processSteps || []).map((step, i) => ({
        number: step.number || String(i + 1).padStart(2, "0"),
        title: step.title,
        description: step.description,
        deliverable: step.deliverable || "Completed Milestone",
      })),
    },
    stats: {
      items: (service.stats || []).map((s, i) => ({
        id: s.id || `stat-${i}`,
        numericValue: s.numericValue,
        suffix: s.suffix,
        decimals: s.decimals,
        label: s.label,
        subtext: s.subtext,
      })),
    },
    industries: {
      label: service.industriesLabel || "Domain Expertise",
      title: service.industriesTitle || "Built For",
      highlight: service.industriesHighlight || "Every Industry",
      text: service.industriesText || "",
      items: (service.industries || []).map((ind, i) => ({
        id: ind.id || `ind-${i}`,
        title: ind.title,
        description: ind.description,
        metric: ind.metric,
        metricLabel: ind.metricLabel,
        iconName: ind.iconName || "Briefcase",
      })),
    },
    faq: {
      label: "Got Questions?",
      title: `FAQs for ${service.title || "This Service"}`,
      highlight: "",
      text: `Clear answers and frequently asked questions about our ${service.title || "service"} process, timelines, and deliverables.`,
      items: (service.faqs || []).map((faq, i) => ({
        id: `faq-${i}`,
        question: faq.question,
        answer: faq.answer,
      })),
    },
    cta: {
      badge: service.ctaBadge || "Let's Build Your Vision",
      title: service.ctaTitle || "Ready to Elevate Your",
      highlight: service.ctaHighlight || "Brand Online?",
      text: service.ctaText || "Partner with us to build an impactful, conversion-engineered digital solution.",
      benefits: service.ctaBenefits && service.ctaBenefits.length > 0 ? service.ctaBenefits : ["100% Code Ownership", "High-Performance Speeds", "Dedicated Support"],
      buttonText: service.ctaButtonText || "Get Free Consultation",
      buttonHref: service.ctaButtonHref || "/contact-us",
    },
  };
}

async function resolveService(slug: string): Promise<{ pageData: ServicePageData; title: string; description: string } | null> {
  const normalized = slug.toLowerCase();
  const dbService = await fetchServiceBySlug(normalized);

  if (dbService && dbService.isActive !== false) {
    return {
      pageData: transformToServicePageData(dbService),
      title: dbService.metaTitle || `${dbService.title} | Sumit DevTech`,
      description: dbService.metaDescription || dbService.description,
    };
  }

  const localDef = supportedServices.find((s) => s.slug === normalized);
  const aliasSlug = SLUG_ALIASES[normalized];
  const aliasedService = aliasSlug ? await fetchServiceBySlug(aliasSlug) : null;

  if (aliasedService && aliasedService.isActive !== false) {
    const transformed = transformToServicePageData(aliasedService);
    if (localDef) {
      transformed.hero = {
        ...transformed.hero,
        badge: `${localDef.shortName} Experts`,
        title: localDef.name,
        highlight: "That Ranks & Converts",
        description: localDef.description,
        chips: localDef.highlights.slice(0, 4).map((h, i) => ({ id: `chip-${i}`, label: h })),
      };
      transformed.faq.title = `FAQs for ${localDef.shortName}`;
    }
    return {
      pageData: transformed,
      title: localDef ? `${localDef.name} | Sumit DevTech` : aliasedService.metaTitle || `${aliasedService.title} | Sumit DevTech`,
      description: localDef ? localDef.description : aliasedService.metaDescription || aliasedService.description,
    };
  }

  const fallbackSlugMap: Record<string, string> = {
    "reactjs-website-development": "web-development",
    "website-development-services": "web-development",
    "web-applications": "web-development",
    "ecommerce-website-development": "ecommerce-development",
    "wordpress-website-development": "wordpress-development",
    "ui-ux-designing": "website-design",
    "digital-marketing-services": "seo-services",
  };
  const fallbackDef =
    localDef ||
    supportedServices.find((s) => s.slug === (fallbackSlugMap[normalized] || aliasSlug));

  if (fallbackDef) {
    return {
      pageData: buildFallbackFromDefinition(fallbackDef),
      title: `${fallbackDef.name} | Sumit DevTech`,
      description: fallbackDef.description,
    };
  }

  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const currentPath = `/services/${slug.toLowerCase()}`;

  // 1. Check if SEO Manager has custom metadata configured for this path
  const customSeo = await fetchSeoByPath(currentPath);
  if (customSeo && customSeo.title) {
    return {
      title: customSeo.title,
      description: customSeo.description,
      keywords: customSeo.keywords && customSeo.keywords.length > 0 ? customSeo.keywords : undefined,
      robots: customSeo.robots || "index, follow",
      alternates: {
        canonical: customSeo.canonicalUrl || `https://sumitdevtech.com${currentPath}`,
      },
      openGraph: {
        title: customSeo.ogTitle || customSeo.title,
        description: customSeo.ogDescription || customSeo.description,
        images: customSeo.ogImage ? [{ url: customSeo.ogImage }] : undefined,
        url: `https://sumitdevtech.com${currentPath}`,
        siteName: "Sumit DevTech",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: customSeo.ogTitle || customSeo.title,
        description: customSeo.ogDescription || customSeo.description,
        images: customSeo.ogImage ? [customSeo.ogImage] : undefined,
      },
    };
  }

  // 2. Fallback to service DB / alias / local data
  const resolved = await resolveService(slug);
  if (!resolved) {
    return {
      title: "Service Not Found | Sumit DevTech",
    };
  }

  return {
    title: resolved.title,
    description: resolved.description,
    alternates: {
      canonical: `/services/${slug.toLowerCase()}`,
    },
    openGraph: {
      title: resolved.title,
      description: resolved.description,
      url: `https://sumitdevtech.com/services/${slug.toLowerCase()}`,
      siteName: "Sumit DevTech",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolved.title,
      description: resolved.description,
    },
  };
}

export default async function DynamicServicePage({ params }: Props) {
  const { service: slug } = await params;
  const currentPath = `/services/${slug.toLowerCase()}`;

  const [resolved, customSeo] = await Promise.all([
    resolveService(slug),
    fetchSeoByPath(currentPath),
  ]);

  if (!resolved) {
    notFound();
  }

  const { pageData } = resolved;

  return (
    <>
      {/* Dynamic Custom Schema Injection if provided by SEO Manager */}
      {customSeo?.customSchemaJson && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: customSeo.customSchemaJson }}
        />
      )}
      <HeroSection data={pageData.hero} />
      <DesignEcosystemSection data={pageData.ecosystem} />
      <ServicesSection data={pageData.services} />
      <ProcessSection data={pageData.process} />
      <StatsSection data={pageData.stats} />
      <IndustriesSection data={pageData.industries} />
      <FaqSection data={pageData.faq} />
    </>
  );
}
