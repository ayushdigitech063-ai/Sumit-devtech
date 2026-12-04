"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Home,
  Sparkles,
  Users,
  GitBranch,
  Award,
  TrendingUp,
  Building2,
  HelpCircle,
  LayoutGrid,
  Save,
  Plus,
  Trash2,
  ExternalLink,
  Loader2,
  Cpu,
  Menu,
} from "lucide-react";
import HomeImageUploader from "./HomeImageUploader";
import NavbarMegaMenuManager from "./NavbarMegaMenuManager";
import {
  fetchHomeHero,
  updateHomeHero,
  fetchHomeAbout,
  updateHomeAbout,
  fetchHomeWorkProcess,
  updateHomeWorkProcess,
  fetchHomeWhyLead,
  updateHomeWhyLead,
  fetchHomeSectionsConfig,
  updateHomeSectionsConfig,
  type HeroBannerData,
  type AboutHomeData,
  type WorkProcessData,
  type WhyLeadData,
  type HomeSectionsConfigData,
} from "@/lib/home-api";
import {
  fetchCommonFaqs,
  createCommonFaq,
  updateCommonFaq,
  deleteCommonFaq,
  fetchCommonIndustries,
  createCommonIndustry,
  updateCommonIndustry,
  deleteCommonIndustry,
  fetchCommonTechnologies,
  createCommonTechnology,
  deleteCommonTechnology,
  type FaqItem,
  type IndustryItem,
  type TechnologyItem,
} from "@/lib/common-api";
import { notify, confirmAction } from "@/lib/alerts";

type TabId =
  | "hero"
  | "about"
  | "process"
  | "whyLead"
  | "impact"
  | "industries"
  | "faqs"
  | "headings"
  | "navbar";

const TABS: { id: TabId; label: string; icon: any }[] = [
  { id: "hero", label: "Hero & Stats", icon: Sparkles },
  { id: "about", label: "About & Numbers", icon: Users },
  { id: "process", label: "Work Process", icon: GitBranch },
  { id: "whyLead", label: "Why We Lead", icon: Award },
  { id: "impact", label: "Proven Impact", icon: TrendingUp },
  { id: "industries", label: "Industries & Tech", icon: Building2 },
  { id: "faqs", label: "FAQs & Side Image", icon: HelpCircle },
  { id: "headings", label: "All Section Titles", icon: LayoutGrid },
  { id: "navbar", label: "Navbar & Mega Menu", icon: Menu },
];

const DEFAULT_HERO: HeroBannerData = {
  locationBadge: "Now booking projects - Jaipur, India",
  baseHeading: "Everything you need to Grow Digitally",
  serviceHighlights: {
    development: "Website Development",
    appDevelopment: "App Development",
    seo: "Search Engine Optimization",
    marketing: "Marketing & Growth",
  },
  description:
    "Fast, beautiful, SEO-ready websites, apps and digital marketing — from startups to enterprises. Fixed pricing, zero ghosting.",
  primaryButtonText: "Get Free Consultation",
  primaryButtonLink: "/contact-us",
  secondaryButtonText: "View Portfolio",
  secondaryButtonLink: "/project",
  stats: [
    { value: "500+", label: "Happy clients" },
    { value: "1000+", label: "Projects done" },
    { value: "4.9★", label: "Google rating" },
  ],
};

const DEFAULT_ABOUT: AboutHomeData = {
  tagline: "WHO WE ARE",
  heading: "Top Web Design & Development Agency in Jaipur",
  description:
    "We work on everything - simple HTML sites, WordPress, eCommerce stores, custom web applications, and business management systems.",
  experienceYears: "12",
  experienceLabel: "Years of Tech Expertise in Business",
  image: { url: "/images/aboutPage/group_photo_1.png", publicId: "" },
  galleryImages: [
    "/images/aboutPage/group_photo_1.png",
    "/images/aboutPage/group_photo_2.png",
    "/images/aboutPage/group_photo_3.png",
    "/images/aboutPage/group_photo_4.png",
  ],
  badges: ["Google Certified Partner", "2026 Tech Excellence"],
  buttonText: "Know more About us",
  buttonLink: "/about-company",
  metricCards: [
    { value: "20+", label: "Full-time Developers" },
    { value: "600+", label: "Happy Clients" },
    { value: "1,200+", label: "Projects Delivered" },
    { value: "100%", label: "Client Satisfaction" },
  ],
};

const inputCls =
  "w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500";
const labelCls = "block text-xs font-semibold text-slate-700 mb-1.5";

export default function AdminHomePage() {
  const [activeTab, setActiveTab] = useState<TabId>("hero");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [hero, setHero] = useState<HeroBannerData>(DEFAULT_HERO);
  const [about, setAbout] = useState<AboutHomeData>(DEFAULT_ABOUT);
  const [workProcess, setWorkProcess] = useState<WorkProcessData>({
    tagline: "WORK PROCESS",
    heading: "Our Proven Process to Deliver Successful Digital Solutions",
    description: "",
    steps: [],
  });
  const [whyLead, setWhyLead] = useState<WhyLeadData>({
    tagline: "WHY WE LEAD",
    heading: "Top-tier Web Agency in Rajasthan",
    features: [],
  });
  const [sectionsConfig, setSectionsConfig] = useState<HomeSectionsConfigData | null>(null);

  // Common collections
  const [industries, setIndustries] = useState<IndustryItem[]>([]);
  const [newIndustry, setNewIndustry] = useState<IndustryItem>({
    name: "",
    iconName: "Building2",
    image: "",
    text: "",
    order: 0,
  });

  const [technologies, setTechnologies] = useState<TechnologyItem[]>([]);
  const [newTech, setNewTech] = useState<TechnologyItem>({
    name: "",
    category: "CMS & Framework",
    icon: "",
    order: 0,
  });

  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [newFaq, setNewFaq] = useState<FaqItem>({
    question: "",
    answer: "",
    category: "general",
    order: 0,
  });

  useEffect(() => {
    async function loadAll() {
      setLoading(true);
      try {
        const [h, a, wp, wl, sc, ind, tech, fq] = await Promise.all([
          fetchHomeHero(),
          fetchHomeAbout(),
          fetchHomeWorkProcess(),
          fetchHomeWhyLead(),
          fetchHomeSectionsConfig(),
          fetchCommonIndustries(),
          fetchCommonTechnologies(),
          fetchCommonFaqs(),
        ]);

        if (h) setHero({ ...DEFAULT_HERO, ...h });
        if (a) {
          setAbout({
            ...DEFAULT_ABOUT,
            ...a,
            galleryImages:
              Array.isArray(a.galleryImages) && a.galleryImages.length > 0
                ? a.galleryImages
                : a.image?.url
                ? [
                    a.image.url,
                    "/images/aboutPage/group_photo_2.png",
                    "/images/aboutPage/group_photo_3.png",
                    "/images/aboutPage/group_photo_4.png",
                  ]
                : DEFAULT_ABOUT.galleryImages,
          });
        }
        if (wp) setWorkProcess(wp);
        if (wl) setWhyLead(wl);
        if (sc) setSectionsConfig(sc);
        setIndustries(ind || []);
        setTechnologies(tech || []);
        setFaqs(fq || []);
      } catch (err) {
        console.error("Failed to load home page CMS data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAll();
  }, []);

  const saveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateHomeHero({
        locationBadge: hero.locationBadge,
        baseHeading: hero.baseHeading,
        serviceHighlights: hero.serviceHighlights,
        description: hero.description,
        primaryButtonText: hero.primaryButtonText,
        primaryButtonLink: hero.primaryButtonLink,
        secondaryButtonText: hero.secondaryButtonText,
        secondaryButtonLink: hero.secondaryButtonLink,
        stats: hero.stats,
      });
      notify.success("Hero section & stats updated!");
    } catch (err: any) {
      notify.error(err?.message || "Failed to update hero");
    } finally {
      setSaving(false);
    }
  };

  const saveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanedGallery = (about.galleryImages || []).filter((u) => u && u.trim() !== "");
      await updateHomeAbout({
        tagline: about.tagline,
        heading: about.heading,
        description: about.description,
        experienceYears: about.experienceYears,
        experienceLabel: about.experienceLabel,
        imageUrl: cleanedGallery[0] || about.image?.url || "",
        galleryImages: cleanedGallery,
        badges: about.badges,
        buttonText: about.buttonText,
        buttonLink: about.buttonLink,
        metricCards: about.metricCards,
      });
      notify.success("About section, stats & all slider images updated!");
    } catch (err: any) {
      notify.error(err?.message || "Failed to update about section");
    } finally {
      setSaving(false);
    }
  };

  const saveWorkProcess = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateHomeWorkProcess({
        tagline: workProcess.tagline,
        heading: workProcess.heading,
        description: workProcess.description,
        steps: workProcess.steps,
      });
      notify.success("Work Process updated!");
    } catch (err: any) {
      notify.error(err?.message || "Failed to update work process");
    } finally {
      setSaving(false);
    }
  };

  const saveWhyLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateHomeWhyLead({
        tagline: whyLead.tagline,
        heading: whyLead.heading,
        features: whyLead.features,
      });
      notify.success("Why We Lead section & images updated!");
    } catch (err: any) {
      notify.error(err?.message || "Failed to update Why We Lead");
    } finally {
      setSaving(false);
    }
  };

  const saveSectionsConfig = async (
    payload: Partial<HomeSectionsConfigData>,
    successMsg = "Home section updated!"
  ) => {
    setSaving(true);
    try {
      const res = await updateHomeSectionsConfig(payload);
      if (res?.data) setSectionsConfig(res.data);
      notify.success(successMsg);
    } catch (err: any) {
      notify.error(err?.message || "Failed to update section");
    } finally {
      setSaving(false);
    }
  };

  const handleAddIndustry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIndustry.name || !newIndustry.text) {
      notify.error("Industry name and description are required.");
      return;
    }
    try {
      const res = await createCommonIndustry({ ...newIndustry, order: industries.length + 1 });
      if (res?.data) {
        setIndustries([...industries, res.data]);
        setNewIndustry({ name: "", iconName: "Building2", image: "", text: "", order: 0 });
        notify.success("Industry added!");
      }
    } catch (err: any) {
      notify.error(err?.message || "Failed to add industry");
    }
  };

  const handleSaveIndustry = async (item: IndustryItem) => {
    if (!item._id) return;
    try {
      await updateCommonIndustry(item._id, item);
      notify.success(`${item.name} updated!`);
    } catch (err: any) {
      notify.error(err?.message || "Failed to update industry");
    }
  };

  const handleDeleteIndustry = async (id?: string) => {
    if (!id) return;
    const ok = await confirmAction({ title: "Delete Industry?", text: "Remove this industry card from Home Page?" });
    if (!ok) return;
    try {
      await deleteCommonIndustry(id);
      setIndustries(industries.filter((i) => i._id !== id));
      notify.success("Industry deleted!");
    } catch (err: any) {
      notify.error(err?.message || "Failed to delete industry");
    }
  };

  const handleAddTech = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTech.name || !newTech.category) {
      notify.error("Technology name and category are required.");
      return;
    }
    try {
      const res = await createCommonTechnology({ ...newTech, order: technologies.length + 1 });
      if (res?.data) {
        setTechnologies([...technologies, res.data]);
        setNewTech({ name: "", category: newTech.category, icon: "", order: 0 });
        notify.success("Technology added!");
      }
    } catch (err: any) {
      notify.error(err?.message || "Failed to add technology");
    }
  };

  const handleDeleteTech = async (id?: string) => {
    if (!id) return;
    try {
      await deleteCommonTechnology(id);
      setTechnologies(technologies.filter((t) => t._id !== id));
      notify.success("Technology deleted!");
    } catch (err: any) {
      notify.error(err?.message || "Failed to delete technology");
    }
  };

  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaq.question || !newFaq.answer) {
      notify.error("Question and answer are required.");
      return;
    }
    try {
      const res = await createCommonFaq({ ...newFaq, order: faqs.length + 1 });
      if (res?.data) {
        setFaqs([...faqs, res.data]);
        setNewFaq({ question: "", answer: "", category: "general", order: 0 });
        notify.success("FAQ added!");
      }
    } catch (err: any) {
      notify.error(err?.message || "Failed to add FAQ");
    }
  };

  const handleSaveFaq = async (item: FaqItem) => {
    if (!item._id) return;
    try {
      await updateCommonFaq(item._id, item);
      notify.success("FAQ updated!");
    } catch (err: any) {
      notify.error(err?.message || "Failed to update FAQ");
    }
  };

  const handleDeleteFaq = async (id?: string) => {
    if (!id) return;
    const ok = await confirmAction({ title: "Delete FAQ?", text: "Remove this FAQ from Home Page?" });
    if (!ok) return;
    try {
      await deleteCommonFaq(id);
      setFaqs(faqs.filter((f) => f._id !== id));
      notify.success("FAQ deleted!");
    } catch (err: any) {
      notify.error(err?.message || "Failed to delete FAQ");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-500 gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-orange-500" />
        <span className="text-sm font-medium">Loading Home Page Sections...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2.5">
            <Home className="w-6 h-6 text-orange-600" />
            Home Page Manager
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Customize all Home Page sections, stats numbers, texts, and upload images directly.
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-orange-400 hover:text-orange-600 transition shadow-2xs"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Preview Live Home Page
        </Link>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                active
                  ? "bg-orange-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: HERO & STATS ==================== */}
      {activeTab === "hero" && (
        <form onSubmit={saveHero} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Hero Banner &amp; Key Stats</h2>
            <p className="text-xs text-slate-500">Top hero headline, rotating service highlights, buttons, and stats numbers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Base Heading *</label>
              <input
                type="text"
                required
                value={hero.baseHeading}
                onChange={(e) => setHero({ ...hero, baseHeading: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Location Badge</label>
              <input
                type="text"
                value={hero.locationBadge}
                onChange={(e) => setHero({ ...hero, locationBadge: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Description *</label>
            <textarea
              rows={3}
              required
              value={hero.description}
              onChange={(e) => setHero({ ...hero, description: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className={labelCls}>Highlight 1 (Web)</label>
              <input
                type="text"
                value={hero.serviceHighlights.development}
                onChange={(e) =>
                  setHero({ ...hero, serviceHighlights: { ...hero.serviceHighlights, development: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Highlight 2 (App)</label>
              <input
                type="text"
                value={hero.serviceHighlights.appDevelopment}
                onChange={(e) =>
                  setHero({ ...hero, serviceHighlights: { ...hero.serviceHighlights, appDevelopment: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Highlight 3 (SEO)</label>
              <input
                type="text"
                value={hero.serviceHighlights.seo}
                onChange={(e) =>
                  setHero({ ...hero, serviceHighlights: { ...hero.serviceHighlights, seo: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Highlight 4 (Growth)</label>
              <input
                type="text"
                value={hero.serviceHighlights.marketing}
                onChange={(e) =>
                  setHero({ ...hero, serviceHighlights: { ...hero.serviceHighlights, marketing: e.target.value } })
                }
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className={labelCls}>Primary Button Text</label>
              <input
                type="text"
                value={hero.primaryButtonText}
                onChange={(e) => setHero({ ...hero, primaryButtonText: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Primary Button Link</label>
              <input
                type="text"
                value={hero.primaryButtonLink}
                onChange={(e) => setHero({ ...hero, primaryButtonLink: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Secondary Button Text</label>
              <input
                type="text"
                value={hero.secondaryButtonText}
                onChange={(e) => setHero({ ...hero, secondaryButtonText: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Secondary Button Link</label>
              <input
                type="text"
                value={hero.secondaryButtonLink}
                onChange={(e) => setHero({ ...hero, secondaryButtonLink: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          {/* Hero Stats Numbers */}
          <div className="border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Hero Stats Numbers</h3>
                <p className="text-xs text-slate-500">Shown directly below hero buttons (e.g. 500+ Happy clients)</p>
              </div>
              <button
                type="button"
                onClick={() => setHero({ ...hero, stats: [...hero.stats, { value: "100+", label: "New Metric" }] })}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-50 text-orange-700 text-xs font-bold hover:bg-orange-100 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Stat
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {hero.stats.map((st, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 relative">
                  <button
                    type="button"
                    onClick={() => setHero({ ...hero, stats: hero.stats.filter((_, i) => i !== idx) })}
                    className="absolute top-2.5 right-2.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    title="Remove stat"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div>
                    <label className={labelCls}>Number / Value</label>
                    <input
                      type="text"
                      value={st.value}
                      onChange={(e) => {
                        const updated = [...hero.stats];
                        updated[idx] = { ...updated[idx], value: e.target.value };
                        setHero({ ...hero, stats: updated });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Label</label>
                    <input
                      type="text"
                      value={st.label}
                      onChange={(e) => {
                        const updated = [...hero.stats];
                        updated[idx] = { ...updated[idx], label: e.target.value };
                        setHero({ ...hero, stats: updated });
                      }}
                      className={inputCls}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save Hero & Stats"}
            </button>
          </div>
        </form>
      )}

      {/* ==================== TAB 2: ABOUT & METRICS ==================== */}
      {activeTab === "about" && (
        <form onSubmit={saveAbout} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">About Section, Experience &amp; Metric Cards</h2>
            <p className="text-xs text-slate-500">Customize Who We Are text, upload Team Image, edit Experience Years, and 4 bottom stats numbers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Tagline</label>
              <input
                type="text"
                value={about.tagline}
                onChange={(e) => setAbout({ ...about, tagline: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Heading *</label>
              <input
                type="text"
                required
                value={about.heading}
                onChange={(e) => setAbout({ ...about, heading: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Description *</label>
            <textarea
              rows={3}
              required
              value={about.description}
              onChange={(e) => setAbout({ ...about, description: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className={labelCls}>Experience Years (Number)</label>
              <input
                type="text"
                value={about.experienceYears}
                onChange={(e) => setAbout({ ...about, experienceYears: e.target.value })}
                placeholder="12"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Experience Label</label>
              <input
                type="text"
                value={about.experienceLabel}
                onChange={(e) => setAbout({ ...about, experienceLabel: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Button Text</label>
              <input
                type="text"
                value={about.buttonText}
                onChange={(e) => setAbout({ ...about, buttonText: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Badge 1 / Badge 2 (Comma separated)</label>
              <input
                type="text"
                value={(about.badges || []).join(", ")}
                onChange={(e) =>
                  setAbout({
                    ...about,
                    badges: e.target.value
                      .split(",")
                      .map((b) => b.trim())
                      .filter(Boolean),
                  })
                }
                className={inputCls}
              />
            </div>
          </div>

          {/* About Team Showcase Slider Images (Multiple Slides) */}
          <div className="border-t border-slate-100 pt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900">About Team Showcase Slider Images</h3>
                <p className="text-xs text-slate-500">Upload or replace all sliding team photos shown on the right side of the About section.</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setAbout({
                    ...about,
                    galleryImages: [...(about.galleryImages || []), ""],
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-50 text-orange-700 text-xs font-bold hover:bg-orange-100 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Slide Image
              </button>
            </div>

            <div className="space-y-3">
              {(about.galleryImages || []).map((imgUrl, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/60 relative">
                  {(about.galleryImages || []).length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setAbout({
                          ...about,
                          galleryImages: (about.galleryImages || []).filter((_, i) => i !== idx),
                        })
                      }
                      className="absolute top-3 right-3 text-slate-400 hover:text-rose-600 cursor-pointer"
                      title="Remove slide"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <HomeImageUploader
                    label={`Slide Image #${idx + 1}`}
                    value={imgUrl}
                    onChange={(url) => {
                      const updated = [...(about.galleryImages || [])];
                      updated[idx] = url;
                      setAbout({
                        ...about,
                        galleryImages: updated,
                        image: idx === 0 ? { url, publicId: "" } : about.image,
                      });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="border-t border-slate-100 pt-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">4 Bottom Stats Numbers Cards</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {about.metricCards.map((mc, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <div>
                    <label className={labelCls}>Number (e.g. 600+)</label>
                    <input
                      type="text"
                      value={mc.value}
                      onChange={(e) => {
                        const updated = [...about.metricCards];
                        updated[idx] = { ...updated[idx], value: e.target.value };
                        setAbout({ ...about, metricCards: updated });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Label</label>
                    <input
                      type="text"
                      value={mc.label}
                      onChange={(e) => {
                        const updated = [...about.metricCards];
                        updated[idx] = { ...updated[idx], label: e.target.value };
                        setAbout({ ...about, metricCards: updated });
                      }}
                      className={inputCls}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save About Section"}
            </button>
          </div>
        </form>
      )}

      {/* ==================== TAB 3: WORK PROCESS ==================== */}
      {activeTab === "process" && (
        <form onSubmit={saveWorkProcess} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Work Process (SDLC Wheel)</h2>
            <p className="text-xs text-slate-500">Edit section heading and all 8 workflow steps.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Tagline</label>
              <input
                type="text"
                value={workProcess.tagline}
                onChange={(e) => setWorkProcess({ ...workProcess, tagline: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Heading</label>
              <input
                type="text"
                value={workProcess.heading}
                onChange={(e) => setWorkProcess({ ...workProcess, heading: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Description</label>
            <textarea
              rows={2}
              value={workProcess.description}
              onChange={(e) => setWorkProcess({ ...workProcess, description: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {workProcess.steps.map((step, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5">
                <div className="text-xs font-bold text-orange-600 uppercase">Step {step.stepNumber}</div>
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) => {
                    const updated = [...workProcess.steps];
                    updated[idx] = { ...updated[idx], title: e.target.value };
                    setWorkProcess({ ...workProcess, steps: updated });
                  }}
                  placeholder="Step title"
                  className={inputCls}
                />
                <textarea
                  rows={2}
                  value={step.description}
                  onChange={(e) => {
                    const updated = [...workProcess.steps];
                    updated[idx] = { ...updated[idx], description: e.target.value };
                    setWorkProcess({ ...workProcess, steps: updated });
                  }}
                  placeholder="Step description"
                  className={inputCls}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save Work Process"}
            </button>
          </div>
        </form>
      )}

      {/* ==================== TAB 4: WHY WE LEAD ==================== */}
      {activeTab === "whyLead" && (
        <form onSubmit={saveWhyLead} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Why We Lead (Feature Slider &amp; Images)</h2>
            <p className="text-xs text-slate-500">Edit each card title, description, badge tag, and upload custom card cover image.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Tagline</label>
              <input
                type="text"
                value={whyLead.tagline}
                onChange={(e) => setWhyLead({ ...whyLead, tagline: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Heading</label>
              <input
                type="text"
                value={whyLead.heading}
                onChange={(e) => setWhyLead({ ...whyLead, heading: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {whyLead.features.map((feat, idx) => (
              <div key={idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="text-xs font-bold text-orange-600 uppercase">Card #{idx + 1}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Title</label>
                    <input
                      type="text"
                      value={feat.title}
                      onChange={(e) => {
                        const updated = [...whyLead.features];
                        updated[idx] = { ...updated[idx], title: e.target.value };
                        setWhyLead({ ...whyLead, features: updated });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Tag Badge</label>
                    <input
                      type="text"
                      value={feat.tag || ""}
                      onChange={(e) => {
                        const updated = [...whyLead.features];
                        updated[idx] = { ...updated[idx], tag: e.target.value };
                        setWhyLead({ ...whyLead, features: updated });
                      }}
                      placeholder="e.g. Decade of Trust"
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea
                    rows={2}
                    value={feat.description}
                    onChange={(e) => {
                      const updated = [...whyLead.features];
                      updated[idx] = { ...updated[idx], description: e.target.value };
                      setWhyLead({ ...whyLead, features: updated });
                    }}
                    className={inputCls}
                  />
                </div>
                <HomeImageUploader
                  label="Card Cover Image"
                  value={feat.image || ""}
                  onChange={(url) => {
                    const updated = [...whyLead.features];
                    updated[idx] = { ...updated[idx], image: url };
                    setWhyLead({ ...whyLead, features: updated });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save Why We Lead"}
            </button>
          </div>
        </form>
      )}

      {/* ==================== TAB 5: PROVEN IMPACT (REAL BUSINESSES) ==================== */}
      {activeTab === "impact" && sectionsConfig && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSectionsConfig({ realBusinesses: sectionsConfig.realBusinesses }, "Proven Impact section updated!");
          }}
          className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6"
        >
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Proven Impact / Real Businesses</h2>
            <p className="text-xs text-slate-500">Edit case study headings, descriptions, and result stats numbers (3x, 40%, 99.9%, etc.).</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Section Label</label>
              <input
                type="text"
                value={sectionsConfig.realBusinesses.label}
                onChange={(e) =>
                  setSectionsConfig({
                    ...sectionsConfig,
                    realBusinesses: { ...sectionsConfig.realBusinesses, label: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Heading</label>
              <input
                type="text"
                value={sectionsConfig.realBusinesses.title}
                onChange={(e) =>
                  setSectionsConfig({
                    ...sectionsConfig,
                    realBusinesses: { ...sectionsConfig.realBusinesses, title: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Orange Highlight Text</label>
              <input
                type="text"
                value={sectionsConfig.realBusinesses.highlight}
                onChange={(e) =>
                  setSectionsConfig({
                    ...sectionsConfig,
                    realBusinesses: { ...sectionsConfig.realBusinesses, highlight: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Section Subtitle</label>
            <textarea
              rows={2}
              value={sectionsConfig.realBusinesses.description}
              onChange={(e) =>
                setSectionsConfig({
                  ...sectionsConfig,
                  realBusinesses: { ...sectionsConfig.realBusinesses, description: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>

          <div className="space-y-4">
            {sectionsConfig.realBusinesses.caseStudies.map((cs, cIdx) => (
              <div key={cs.id || cIdx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className={labelCls}>Tag (e.g. FINTECH)</label>
                    <input
                      type="text"
                      value={cs.tag}
                      onChange={(e) => {
                        const updated = [...sectionsConfig.realBusinesses.caseStudies];
                        updated[cIdx] = { ...updated[cIdx], tag: e.target.value };
                        setSectionsConfig({
                          ...sectionsConfig,
                          realBusinesses: { ...sectionsConfig.realBusinesses, caseStudies: updated },
                        });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Card Title</label>
                    <input
                      type="text"
                      value={cs.title}
                      onChange={(e) => {
                        const updated = [...sectionsConfig.realBusinesses.caseStudies];
                        updated[cIdx] = { ...updated[cIdx], title: e.target.value };
                        setSectionsConfig({
                          ...sectionsConfig,
                          realBusinesses: { ...sectionsConfig.realBusinesses, caseStudies: updated },
                        });
                      }}
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <input
                    type="text"
                    value={cs.description}
                    onChange={(e) => {
                      const updated = [...sectionsConfig.realBusinesses.caseStudies];
                      updated[cIdx] = { ...updated[cIdx], description: e.target.value };
                      setSectionsConfig({
                        ...sectionsConfig,
                        realBusinesses: { ...sectionsConfig.realBusinesses, caseStudies: updated },
                      });
                    }}
                    className={inputCls}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {cs.stats.map((st, sIdx) => (
                    <div key={sIdx} className="p-2.5 rounded-xl bg-white border border-slate-200 grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={st.value}
                        onChange={(e) => {
                          const updated = [...sectionsConfig.realBusinesses.caseStudies];
                          const stats = [...updated[cIdx].stats];
                          stats[sIdx] = { ...stats[sIdx], value: e.target.value };
                          updated[cIdx] = { ...updated[cIdx], stats };
                          setSectionsConfig({
                            ...sectionsConfig,
                            realBusinesses: { ...sectionsConfig.realBusinesses, caseStudies: updated },
                          });
                        }}
                        placeholder="Value (3x)"
                        className="px-2.5 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={st.label}
                        onChange={(e) => {
                          const updated = [...sectionsConfig.realBusinesses.caseStudies];
                          const stats = [...updated[cIdx].stats];
                          stats[sIdx] = { ...stats[sIdx], label: e.target.value };
                          updated[cIdx] = { ...updated[cIdx], stats };
                          setSectionsConfig({
                            ...sectionsConfig,
                            realBusinesses: { ...sectionsConfig.realBusinesses, caseStudies: updated },
                          });
                        }}
                        placeholder="Label"
                        className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save Proven Impact"}
            </button>
          </div>
        </form>
      )}

      {/* ==================== TAB 6: INDUSTRIES & TECH ==================== */}
      {activeTab === "industries" && (
        <div className="space-y-6">
          {/* Industries Manager */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">Industries Cards (with Image Upload)</h2>
              <p className="text-xs text-slate-500">Manage stacked industry cards shown on the Home Page.</p>
            </div>

            <div className="space-y-4">
              {industries.map((ind, idx) => (
                <div key={ind._id || idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <label className={labelCls}>Industry Name</label>
                      <input
                        type="text"
                        value={ind.name}
                        onChange={(e) => {
                          const updated = [...industries];
                          updated[idx] = { ...updated[idx], name: e.target.value };
                          setIndustries(updated);
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div className="sm:w-48">
                      <label className={labelCls}>Icon Name</label>
                      <input
                        type="text"
                        value={ind.iconName}
                        onChange={(e) => {
                          const updated = [...industries];
                          updated[idx] = { ...updated[idx], iconName: e.target.value };
                          setIndustries(updated);
                        }}
                        placeholder="ShoppingCart, HeartPulse..."
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Description</label>
                    <textarea
                      rows={2}
                      value={ind.text}
                      onChange={(e) => {
                        const updated = [...industries];
                        updated[idx] = { ...updated[idx], text: e.target.value };
                        setIndustries(updated);
                      }}
                      className={inputCls}
                    />
                  </div>
                  <HomeImageUploader
                    label="Industry Card Image"
                    value={ind.image || ""}
                    onChange={(url) => {
                      const updated = [...industries];
                      updated[idx] = { ...updated[idx], image: url };
                      setIndustries(updated);
                    }}
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleDeleteIndustry(ind._id)}
                      className="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 text-xs font-bold hover:bg-rose-50 cursor-pointer inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveIndustry(ind)}
                      className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Card
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add New Industry */}
            <form onSubmit={handleAddIndustry} className="p-4 rounded-2xl border-2 border-dashed border-slate-200 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-orange-600">+ Add New Industry</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Industry Name (e.g. Real Estate)"
                  value={newIndustry.name}
                  onChange={(e) => setNewIndustry({ ...newIndustry, name: e.target.value })}
                  className={inputCls}
                />
                <input
                  type="text"
                  placeholder="Icon (Building2, Plane, HeartPulse, ShoppingCart)"
                  value={newIndustry.iconName}
                  onChange={(e) => setNewIndustry({ ...newIndustry, iconName: e.target.value })}
                  className={inputCls}
                />
              </div>
              <textarea
                rows={2}
                placeholder="Description..."
                value={newIndustry.text}
                onChange={(e) => setNewIndustry({ ...newIndustry, text: e.target.value })}
                className={inputCls}
              />
              <HomeImageUploader
                label="Industry Image (Optional)"
                value={newIndustry.image || ""}
                onChange={(url) => setNewIndustry({ ...newIndustry, image: url })}
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Industry
              </button>
            </form>
          </div>

          {/* Technologies Manager */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-orange-600" />
              <div>
                <h2 className="text-lg font-bold text-slate-900">Technologies Stack Items</h2>
                <p className="text-xs text-slate-500">Add or remove technology logos grouped by category.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {technologies.map((t) => (
                <div key={t._id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {t.icon && <img src={t.icon} alt={t.name} className="w-7 h-7 object-contain shrink-0" />}
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">{t.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{t.category}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteTech(t._id)}
                    className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddTech} className="p-4 rounded-2xl border-2 border-dashed border-slate-200 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-orange-600">+ Add Technology</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Name (e.g. Next.js)"
                  value={newTech.name}
                  onChange={(e) => setNewTech({ ...newTech, name: e.target.value })}
                  className={inputCls}
                />
                <input
                  type="text"
                  placeholder="Category (e.g. CMS & Framework)"
                  value={newTech.category}
                  onChange={(e) => setNewTech({ ...newTech, category: e.target.value })}
                  className={inputCls}
                />
              </div>
              <HomeImageUploader
                label="Technology Icon / Logo"
                value={newTech.icon}
                onChange={(url) => setNewTech({ ...newTech, icon: url })}
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Technology
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== TAB 7: FAQS & SIDE IMAGE ==================== */}
      {activeTab === "faqs" && sectionsConfig && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveSectionsConfig({ faqSection: sectionsConfig.faqSection }, "FAQ section & image updated!");
            }}
            className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5"
          >
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">FAQ Section Heading &amp; Side Image</h2>
              <p className="text-xs text-slate-500">Upload a custom photo for the left FAQ card and customize its overlay text.</p>
            </div>

            <HomeImageUploader
              label="FAQ Left Card Team Image"
              value={sectionsConfig.faqSection.imageUrl}
              onChange={(url) =>
                setSectionsConfig({
                  ...sectionsConfig,
                  faqSection: { ...sectionsConfig.faqSection, imageUrl: url },
                })
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>Image Top Badge</label>
                <input
                  type="text"
                  value={sectionsConfig.faqSection.badgeText}
                  onChange={(e) =>
                    setSectionsConfig({
                      ...sectionsConfig,
                      faqSection: { ...sectionsConfig.faqSection, badgeText: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Image Card Title</label>
                <input
                  type="text"
                  value={sectionsConfig.faqSection.cardTitle}
                  onChange={(e) =>
                    setSectionsConfig({
                      ...sectionsConfig,
                      faqSection: { ...sectionsConfig.faqSection, cardTitle: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>CTA Button Text</label>
                <input
                  type="text"
                  value={sectionsConfig.faqSection.buttonText || ""}
                  onChange={(e) =>
                    setSectionsConfig({
                      ...sectionsConfig,
                      faqSection: { ...sectionsConfig.faqSection, buttonText: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>FAQ Heading</label>
                <input
                  type="text"
                  value={sectionsConfig.faqSection.title}
                  onChange={(e) =>
                    setSectionsConfig({
                      ...sectionsConfig,
                      faqSection: { ...sectionsConfig.faqSection, title: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Highlight Word</label>
                <input
                  type="text"
                  value={sectionsConfig.faqSection.highlight}
                  onChange={(e) =>
                    setSectionsConfig({
                      ...sectionsConfig,
                      faqSection: { ...sectionsConfig.faqSection, highlight: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Image Card Subtitle</label>
                <input
                  type="text"
                  value={sectionsConfig.faqSection.cardSubtitle}
                  onChange={(e) =>
                    setSectionsConfig({
                      ...sectionsConfig,
                      faqSection: { ...sectionsConfig.faqSection, cardSubtitle: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save FAQ Settings &amp; Image
              </button>
            </div>
          </form>

          {/* FAQs List CRUD */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
            <h3 className="text-base font-bold text-slate-900">Home Page FAQ Items</h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={faq._id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5">
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const updated = [...faqs];
                      updated[idx] = { ...updated[idx], question: e.target.value };
                      setFaqs(updated);
                    }}
                    className={inputCls}
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const updated = [...faqs];
                      updated[idx] = { ...updated[idx], answer: e.target.value };
                      setFaqs(updated);
                    }}
                    className={inputCls}
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleDeleteFaq(faq._id)}
                      className="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 text-xs font-bold hover:bg-rose-50 cursor-pointer"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveFaq(faq)}
                      className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Save FAQ
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddFaq} className="p-4 rounded-2xl border-2 border-dashed border-slate-200 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-600">+ Add New FAQ</h4>
              <input
                type="text"
                placeholder="Question..."
                value={newFaq.question}
                onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                className={inputCls}
              />
              <textarea
                rows={2}
                placeholder="Answer..."
                value={newFaq.answer}
                onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                className={inputCls}
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add FAQ
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== TAB 8: ALL SECTION HEADINGS ==================== */}
      {activeTab === "headings" && sectionsConfig && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSectionsConfig(
              {
                servicesSection: sectionsConfig.servicesSection,
                projectsSection: sectionsConfig.projectsSection,
                clientsSection: sectionsConfig.clientsSection,
                industriesSection: sectionsConfig.industriesSection,
                testimonialsSection: sectionsConfig.testimonialsSection,
                technologySection: sectionsConfig.technologySection,
                teamSection: sectionsConfig.teamSection,
                globalSection: sectionsConfig.globalSection,
              },
              "All Home Page section titles updated!"
            );
          }}
          className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6"
        >
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Manage All Other Home Section Titles &amp; Quick Links</h2>
            <p className="text-xs text-slate-500">Edit titles/subtitles of Services, Projects, Clients, Testimonials, Team, and Global sections.</p>
          </div>

          {(
            [
              { key: "servicesSection", name: "Services Section", manageHref: "/admin/services", manageLabel: "Manage Services Items" },
              { key: "projectsSection", name: "Projects Showcase Section", manageHref: "/admin/projects", manageLabel: "Manage Projects & Images" },
              { key: "clientsSection", name: "Clients Logo Marquee", manageHref: "/admin/clients", manageLabel: "Manage Client Logos" },
              { key: "industriesSection", name: "Industries Section", manageHref: "", manageLabel: "" },
              { key: "testimonialsSection", name: "Testimonials Section", manageHref: "/admin/testimonials", manageLabel: "Manage Testimonials" },
              { key: "technologySection", name: "Technology Section", manageHref: "", manageLabel: "" },
              { key: "teamSection", name: "Team Section", manageHref: "/admin/team", manageLabel: "Manage Team Members & Photos" },
              { key: "globalSection", name: "Global Clients Section", manageHref: "", manageLabel: "" },
            ] as const
          ).map(({ key, name, manageHref, manageLabel }) => {
            const sec = sectionsConfig[key];
            return (
              <div key={key} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{name}</h3>
                  {manageHref && (
                    <Link
                      href={manageHref}
                      className="text-xs font-bold text-orange-600 hover:underline inline-flex items-center gap-1"
                    >
                      {manageLabel} <ExternalLink className="w-3 h-3" />
                    </Link>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className={labelCls}>Small Label</label>
                    <input
                      type="text"
                      value={sec.label || ""}
                      onChange={(e) =>
                        setSectionsConfig({
                          ...sectionsConfig,
                          [key]: { ...sec, label: e.target.value },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Main Title</label>
                    <input
                      type="text"
                      value={sec.title || ""}
                      onChange={(e) =>
                        setSectionsConfig({
                          ...sectionsConfig,
                          [key]: { ...sec, title: e.target.value },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Highlight Word(s)</label>
                    <input
                      type="text"
                      value={sec.highlight || ""}
                      onChange={(e) =>
                        setSectionsConfig({
                          ...sectionsConfig,
                          [key]: { ...sec, highlight: e.target.value },
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Subtitle / Description</label>
                  <input
                    type="text"
                    value={sec.description || ""}
                    onChange={(e) =>
                      setSectionsConfig({
                        ...sectionsConfig,
                        [key]: { ...sec, description: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            );
          })}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save All Section Headings"}
            </button>
          </div>
        </form>
      )}

      {activeTab === "navbar" && <NavbarMegaMenuManager />}
    </div>
  );
}
