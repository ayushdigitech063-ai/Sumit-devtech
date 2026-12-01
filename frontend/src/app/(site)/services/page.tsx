import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import Container from "@/app/ui/Container";
import { fetchServices } from "@/lib/services-api";
import { serviceMenu } from "@/config/navigations";

export const metadata: Metadata = {
  title: "Our Services | Website Development Company 4u",
  description:
    "Explore end-to-end web design, Next.js & React development, WordPress, Shopify, mobile apps, SEO, and digital marketing services.",
  alternates: { canonical: "/services" },
};

interface DirectoryCard {
  slug: string;
  title: string;
  description: string;
  badge: string;
}

const FALLBACK_CARDS: DirectoryCard[] = serviceMenu.flatMap((group) =>
  group.items.map((item) => ({
    slug: item.href.replace(/^\/services\//, ""),
    title: item.label,
    description: item.desc,
    badge: group.title,
  }))
);

export default async function ServicesDirectoryPage() {
  const dbServices = await fetchServices(false);

  const cards: DirectoryCard[] =
    dbServices && dbServices.length > 0
      ? dbServices
          .filter((s) => s.isActive !== false)
          .map((s) => ({
            slug: s.slug,
            title: s.highlight ? `${s.title} ${s.highlight}`.trim() : s.title,
            description: s.description,
            badge: s.badge || "Service",
          }))
      : FALLBACK_CARDS;

  // Ensure SEO Services shortcut is always present in the directory
  if (!cards.some((c) => c.slug === "seo-services")) {
    cards.push({
      slug: "seo-services",
      title: "Search Engine Optimization (SEO)",
      description:
        "Rank #1 on Google with high-intent keyword strategy, technical Core Web Vitals audits, and ROI-driven organic growth.",
      badge: "Marketing & Growth",
    });
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#faf9f6] via-light to-white pt-44 sm:pt-48 md:pt-52 pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 bg-[radial-gradient(#0000000a_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-[1140px]">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
              <Sparkles size={13} className="text-accent" />
              Full-Spectrum Digital Solutions
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Our Specialized <span className="text-brand">Services</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
              From bespoke UI/UX design and high-speed Next.js web applications to Shopify stores,
              mobile apps, and ROI-driven SEO — discover how we help businesses grow online.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-xl"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-100 px-3 py-1 text-[11px] font-bold text-orange-700">
                      <Layers size={12} className="text-accent" />
                      {service.badge}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-light border border-line text-slate-700 transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:rotate-45">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  <h2 className="font-heading text-xl font-extrabold text-slate-900 group-hover:text-accent transition-colors mb-2.5">
                    {service.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line/70 flex items-center justify-between text-xs font-bold text-accent">
                  <span>Explore Service Details</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
