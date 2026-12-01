import { apiFetch } from "@/lib/api";

export interface StatItem {
  value: string;
  label: string;
}

export interface HeroBannerData {
  locationBadge: string;
  baseHeading: string;
  serviceHighlights: {
    development: string;
    appDevelopment: string;
    seo: string;
    marketing: string;
  };
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  stats: StatItem[];
}

export interface AboutHomeData {
  tagline: string;
  heading: string;
  description: string;
  experienceYears: string;
  experienceLabel: string;
  image: { url: string; publicId: string };
  galleryImages?: string[];
  badges: string[];
  buttonText: string;
  buttonLink: string;
  metricCards: StatItem[];
}

export interface WorkProcessData {
  tagline: string;
  heading: string;
  description: string;
  steps: { stepNumber: number; title: string; description: string }[];
}

export interface WhyLeadFeature {
  title: string;
  description: string;
  icon?: string;
  tag?: string;
  image?: string;
  details?: string[];
}

export interface WhyLeadData {
  tagline: string;
  heading: string;
  features: WhyLeadFeature[];
}

export interface CaseStudyItem {
  id: string;
  stepNumber: string;
  tag: string;
  title: string;
  description: string;
  previewType: "mobile" | "card" | "health";
  stats: StatItem[];
  url: string;
}

export interface SectionHeadingConfig {
  label: string;
  title: string;
  highlight: string;
  description: string;
  buttonText?: string;
}

export interface HomeSectionsConfigData {
  servicesSection: SectionHeadingConfig;
  realBusinesses: {
    label: string;
    title: string;
    highlight: string;
    description: string;
    caseStudies: CaseStudyItem[];
  };
  projectsSection: SectionHeadingConfig;
  clientsSection: SectionHeadingConfig;
  industriesSection: SectionHeadingConfig;
  testimonialsSection: SectionHeadingConfig;
  technologySection: SectionHeadingConfig;
  teamSection: SectionHeadingConfig;
  globalSection: SectionHeadingConfig;
  faqSection: SectionHeadingConfig & {
    imageUrl: string;
    badgeText: string;
    cardTitle: string;
    cardSubtitle: string;
  };
}

export async function fetchHomeHero(): Promise<HeroBannerData | null> {
  try {
    const res = await apiFetch<{ success: boolean; data: HeroBannerData }>("/home/hero");
    return res?.data || null;
  } catch {
    return null;
  }
}

export async function updateHomeHero(payload: Partial<HeroBannerData>) {
  return apiFetch<{ success: boolean; message: string; data: HeroBannerData }>("/home/hero", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function fetchHomeAbout(): Promise<AboutHomeData | null> {
  try {
    const res = await apiFetch<{ success: boolean; data: AboutHomeData }>("/home/about");
    return res?.data || null;
  } catch {
    return null;
  }
}

export async function updateHomeAbout(payload: Partial<AboutHomeData> & { imageUrl?: string }) {
  return apiFetch<{ success: boolean; message: string; data: AboutHomeData }>("/home/about", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function fetchHomeWorkProcess(): Promise<WorkProcessData | null> {
  try {
    const res = await apiFetch<{ success: boolean; data: WorkProcessData }>("/home/work-process");
    return res?.data || null;
  } catch {
    return null;
  }
}

export async function updateHomeWorkProcess(payload: Partial<WorkProcessData>) {
  return apiFetch<{ success: boolean; message: string; data: WorkProcessData }>("/home/work-process", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function fetchHomeWhyLead(): Promise<WhyLeadData | null> {
  try {
    const res = await apiFetch<{ success: boolean; data: WhyLeadData }>("/home/why-lead");
    return res?.data || null;
  } catch {
    return null;
  }
}

export async function updateHomeWhyLead(payload: Partial<WhyLeadData>) {
  return apiFetch<{ success: boolean; message: string; data: WhyLeadData }>("/home/why-lead", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

let sectionsConfigPromise: Promise<HomeSectionsConfigData | null> | null = null;
let sectionsConfigFetchedAt = 0;

export async function fetchHomeSectionsConfig(): Promise<HomeSectionsConfigData | null> {
  if (typeof window !== "undefined") {
    const now = Date.now();
    if (sectionsConfigPromise && now - sectionsConfigFetchedAt < 2000) {
      return sectionsConfigPromise;
    }
    sectionsConfigFetchedAt = now;
    sectionsConfigPromise = apiFetch<{ success: boolean; data: HomeSectionsConfigData }>("/home/sections-config")
      .then((res) => res?.data || null)
      .catch(() => null);
    return sectionsConfigPromise;
  }
  try {
    const res = await apiFetch<{ success: boolean; data: HomeSectionsConfigData }>("/home/sections-config");
    return res?.data || null;
  } catch {
    return null;
  }
}

export async function updateHomeSectionsConfig(payload: Partial<HomeSectionsConfigData>) {
  sectionsConfigPromise = null;
  return apiFetch<{ success: boolean; message: string; data: HomeSectionsConfigData }>("/home/sections-config", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}
