"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ExternalLink,
  Search,
  Globe,
  FileCode,
  Layers,
  CheckCircle2,
  Copy,
  Check,
  RefreshCw,
  Trash2,
  Plus,
  Eye,
  EyeOff,
  Edit2,
  X,
  ListTree,
} from "lucide-react";
import { supportedCities as fallbackCities, supportedServices } from "@/data/locations-data";
import { blogPosts as fallbackBlogs } from "@/data/blog-data";
import { projectDetails } from "@/data/projects-data";
import { site } from "@/config/site";
import {
  CityLocationData,
  fetchCities,
  deleteCity,
  updateCity,
  createCity,
} from "@/lib/cities-api";
import { fetchServices } from "@/lib/services-api";
import { fetchPublicBlogs } from "@/lib/blogs-api";
import { confirmAction, notify } from "@/lib/alerts";

type ActiveTab = "cities" | "sitemap";

interface SitemapEntry {
  url: string;
  path: string;
  group: "Core Pages" | "Services" | "City Pages" | "Blogs" | "Projects";
  priority: string;
  changeFrequency: string;
  isActive: boolean;
}

const CORE_ROUTES = [
  { path: "/", priority: "1.0", changeFrequency: "daily" },
  { path: "/services", priority: "0.9", changeFrequency: "weekly" },
  { path: "/about-company", priority: "0.8", changeFrequency: "monthly" },
  { path: "/packages", priority: "0.9", changeFrequency: "weekly" },
  { path: "/portfolio", priority: "0.9", changeFrequency: "weekly" },
  { path: "/project", priority: "0.8", changeFrequency: "weekly" },
  { path: "/all-projects", priority: "0.8", changeFrequency: "weekly" },
  { path: "/testimonial", priority: "0.8", changeFrequency: "weekly" },
  { path: "/our-team", priority: "0.7", changeFrequency: "monthly" },
  { path: "/career", priority: "0.7", changeFrequency: "weekly" },
  { path: "/blogs", priority: "0.9", changeFrequency: "daily" },
  { path: "/contact-us", priority: "0.9", changeFrequency: "monthly" },
];

const PRESET_SERVICE_SLUGS = [
  "website-design",
  "reactjs-website-development",
  "wordpress-website-development",
  "shopify-website-development",
  "ecommerce-website-development",
  "digital-marketing-services",
  "php-website-development",
  "responsive-website-design",
  "dynamic-website-design",
  "maintenance-hosting-support",
  "website-maintenance",
  "seo-services",
];

export default function AdminSitemapPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("cities");
  const [cities, setCities] = useState<CityLocationData[]>([]);
  const [serviceSlugs, setServiceSlugs] = useState<string[]>(PRESET_SERVICE_SLUGS);
  const [blogSlugs, setBlogSlugs] = useState<string[]>(fallbackBlogs.map((b) => b.slug));
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");
  const [sitemapGroupFilter, setSitemapGroupFilter] = useState<string>("All");
  const [sitemapSearch, setSitemapSearch] = useState("");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  // Add / Edit City Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCityId, setEditingCityId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    state: "",
    country: "India",
    tagline: "",
    phone: "",
    popularAreas: "",
    localKeywords: "",
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [cityList, dbServices, blogsRes] = await Promise.all([
        fetchCities(false),
        fetchServices(false),
        fetchPublicBlogs(),
      ]);

      if (cityList && cityList.length > 0) {
        setCities(cityList);
      } else {
        setCities(fallbackCities.map((c) => ({ ...c, isActive: true })));
      }

      if (dbServices && dbServices.length > 0) {
        const activeDbSlugs = dbServices.filter((s) => s.isActive !== false).map((s) => s.slug);
        setServiceSlugs(Array.from(new Set([...PRESET_SERVICE_SLUGS, ...activeDbSlugs])));
      }

      if (blogsRes?.success && Array.isArray(blogsRes.data) && blogsRes.data.length > 0) {
        setBlogSlugs(Array.from(new Set(blogsRes.data.map((b: any) => b.slug))));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Matrix of all City + Service landing pages
  const allCityPages = useMemo(
    () =>
      supportedServices.flatMap((service) =>
        cities.map((city) => ({
          _id: city._id,
          serviceName: service.shortName,
          serviceSlug: service.slug,
          cityName: city.name,
          citySlug: city.slug,
          state: city.state,
          country: city.country,
          isActive: city.isActive !== false,
          url: `${site.url}/services/${service.slug}/${city.slug}`,
          relativeUrl: `/services/${service.slug}/${city.slug}`,
          cityObj: city,
        }))
      ),
    [cities]
  );

  const filteredPages = useMemo(
    () =>
      allCityPages.filter((item) => {
        const matchesSearch =
          item.cityName.toLowerCase().includes(search.toLowerCase()) ||
          item.serviceName.toLowerCase().includes(search.toLowerCase()) ||
          item.relativeUrl.toLowerCase().includes(search.toLowerCase());
        const matchesCity = selectedCity === "all" || item.citySlug === selectedCity;
        return matchesSearch && matchesCity;
      }),
    [allCityPages, search, selectedCity]
  );

  // Full Sitemap Entries matching sitemap.xml
  const allSitemapEntries = useMemo<SitemapEntry[]>(() => {
    const core: SitemapEntry[] = CORE_ROUTES.map((r) => ({
      url: r.path === "/" ? site.url : `${site.url}${r.path}`,
      path: r.path,
      group: "Core Pages",
      priority: r.priority,
      changeFrequency: r.changeFrequency,
      isActive: true,
    }));

    const services: SitemapEntry[] = serviceSlugs.map((slug) => ({
      url: `${site.url}/services/${slug}`,
      path: `/services/${slug}`,
      group: "Services",
      priority: "0.85",
      changeFrequency: "weekly",
      isActive: true,
    }));

    const cityEntries: SitemapEntry[] = allCityPages.map((p) => ({
      url: p.url,
      path: p.relativeUrl,
      group: "City Pages",
      priority: "0.8",
      changeFrequency: "weekly",
      isActive: p.isActive,
    }));

    const blogs: SitemapEntry[] = blogSlugs.map((slug) => ({
      url: `${site.url}/blogs/${slug}`,
      path: `/blogs/${slug}`,
      group: "Blogs",
      priority: "0.75",
      changeFrequency: "weekly",
      isActive: true,
    }));

    const projects: SitemapEntry[] = (projectDetails || []).map((p) => ({
      url: `${site.url}/project-detail/${p.slug}`,
      path: `/project-detail/${p.slug}`,
      group: "Projects",
      priority: "0.75",
      changeFrequency: "monthly",
      isActive: true,
    }));

    return [...core, ...services, ...cityEntries, ...blogs, ...projects];
  }, [serviceSlugs, allCityPages, blogSlugs]);

  const filteredSitemapEntries = useMemo(
    () =>
      allSitemapEntries.filter((entry) => {
        const matchesGroup = sitemapGroupFilter === "All" || entry.group === sitemapGroupFilter;
        const matchesSearch =
          entry.path.toLowerCase().includes(sitemapSearch.toLowerCase()) ||
          entry.url.toLowerCase().includes(sitemapSearch.toLowerCase()) ||
          entry.group.toLowerCase().includes(sitemapSearch.toLowerCase());
        return matchesGroup && matchesSearch;
      }),
    [allSitemapEntries, sitemapGroupFilter, sitemapSearch]
  );

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    notify.success("URL copied to clipboard!");
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const openAddModal = () => {
    setEditingCityId(null);
    setFormData({
      name: "",
      state: "",
      country: "India",
      tagline: "",
      phone: "",
      popularAreas: "",
      localKeywords: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (city: CityLocationData) => {
    if (!city._id) {
      notify.error("Default static cities can be edited once saved to the database.");
      return;
    }
    setEditingCityId(city._id);
    setFormData({
      name: city.name,
      state: city.state,
      country: city.country || "India",
      tagline: city.tagline || "",
      phone: city.phone || "",
      popularAreas: (city.popularAreas || []).join(", "),
      localKeywords: (city.localKeywords || []).join(", "),
    });
    setIsModalOpen(true);
  };

  const handleToggleActive = async (city: CityLocationData) => {
    if (!city._id) return;
    try {
      const updated = await updateCity(city._id, { isActive: !city.isActive });
      if (updated.success) {
        setCities((prev) =>
          prev.map((c) => (c._id === city._id ? { ...c, isActive: !c.isActive } : c))
        );
        notify.success(`${city.name} ${!city.isActive ? "enabled" : "disabled"} in sitemap!`);
      }
    } catch {
      notify.error("Status update failed");
    }
  };

  const handleDeleteCity = async (city: CityLocationData) => {
    if (!city._id) return;
    const confirmed = await confirmAction({
      title: `Delete ${city.name} from Sitemap?`,
      text: `All ${supportedServices.length} landing pages for this city will be permanently removed from the sitemap and website routes.`,
      confirmButtonText: "Yes, Delete City",
    });

    if (!confirmed) return;

    try {
      const res = await deleteCity(city._id);
      if (res.success) {
        setCities((prev) => prev.filter((c) => c._id !== city._id));
        notify.success(`${city.name} deleted successfully!`);
      }
    } catch {
      notify.error("Failed to delete city");
    }
  };

  const handleSubmitCity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.state) {
      notify.error("City name and state are required!");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      state: formData.state.trim(),
      country: formData.country.trim() || "India",
      tagline: formData.tagline.trim(),
      phone: formData.phone.trim(),
      popularAreas: formData.popularAreas.split(",").map((s) => s.trim()).filter(Boolean),
      localKeywords: formData.localKeywords.split(",").map((s) => s.trim()).filter(Boolean),
    };

    setActionLoading(true);
    try {
      if (editingCityId) {
        const res = await updateCity(editingCityId, payload);
        if (res.success && res.city) {
          setCities((prev) => prev.map((c) => (c._id === editingCityId ? res.city! : c)));
          setIsModalOpen(false);
          notify.success(`City "${res.city.name}" updated!`);
        } else {
          notify.error(res.message || "Failed to update city");
        }
      } else {
        const res = await createCity(payload);
        if (res.success && res.city) {
          setCities((prev) => [res.city!, ...prev]);
          setIsModalOpen(false);
          notify.success(`City "${res.city.name}" added with ${supportedServices.length} landing pages!`);
        } else {
          notify.error(res.message || "Failed to add city");
        }
      }
    } catch (e: any) {
      notify.error(e.message || "Something went wrong");
    } finally {
      setActionLoading(false);
    }
  };

  const activeCityPagesCount = allCityPages.filter((p) => p.isActive).length;
  const activeTotalSitemapCount = allSitemapEntries.filter((e) => e.isActive).length;

  return (
    <div className="space-y-6 font-sans pb-10 text-slate-800">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-black">Cities &amp; Sitemap Pages</h1>
            <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-700">
              {activeTotalSitemapCount} Live Sitemap URLs
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Manage cities, generate new city SEO landing pages, and inspect all indexed URLs in sitemap.xml.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-black text-white px-4 py-2.5 text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
          >
            <Plus size={16} />
            <span>Add New City</span>
          </button>

          <Link
            href="/sitemap.xml"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 transition"
          >
            <FileCode size={16} />
            <span>Open sitemap.xml</span>
            <ExternalLink size={13} className="opacity-80" />
          </Link>
        </div>
      </div>

      {/* Summary KPI Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Cities</span>
            <MapPin size={18} className="text-orange-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2">{cities.length}</div>
          <p className="text-xs text-slate-500 mt-1 line-clamp-1">
            {cities.map((c) => c.name).join(", ")}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">City Pages</span>
            <Layers size={18} className="text-blue-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2">{activeCityPagesCount}</div>
          <p className="text-xs text-slate-500 mt-1">{supportedServices.length} services per city</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">All Sitemap URLs</span>
            <Globe size={18} className="text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2">{activeTotalSitemapCount}</div>
          <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <CheckCircle2 size={13} /> Synced with sitemap.xml
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Core + Service + Blog</span>
            <ListTree size={18} className="text-purple-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2">
            {CORE_ROUTES.length + serviceSlugs.length + blogSlugs.length + projectDetails.length}
          </div>
          <p className="text-xs text-slate-500 mt-1">Static, services, blogs &amp; projects</p>
        </div>
      </div>

      {/* Main View Switcher Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs w-fit">
        <button
          type="button"
          onClick={() => setActiveTab("cities")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
            activeTab === "cities"
              ? "bg-orange-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <MapPin size={15} />
          Cities &amp; City Landing Pages ({allCityPages.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("sitemap")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
            activeTab === "sitemap"
              ? "bg-orange-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <ListTree size={15} />
          All Sitemap Pages ({allSitemapEntries.length})
        </button>
      </div>

      {/* ==================== TAB 1: CITIES & CITY PAGES ==================== */}
      {activeTab === "cities" && (
        <>
          {/* Cities Management Pills */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Configured Cities ({cities.length})
              </h2>
              <span className="text-xs text-slate-400">
                Edit, hide/show in sitemap, or delete a city
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {cities.map((c) => (
                <div
                  key={c._id || c.slug}
                  className={`inline-flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl border text-xs font-medium transition ${
                    c.isActive !== false
                      ? "bg-slate-50 border-slate-200 text-slate-800"
                      : "bg-red-50/50 border-red-200 text-slate-400 line-through"
                  }`}
                >
                  <MapPin size={13} className={c.isActive !== false ? "text-orange-500" : "text-slate-400"} />
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-[10px] text-slate-400">({c.state})</span>

                  {c._id && (
                    <button
                      onClick={() => openEditModal(c)}
                      title={`Edit ${c.name}`}
                      className="p-1 hover:bg-slate-200/60 rounded-md text-slate-500 hover:text-orange-600 transition cursor-pointer"
                    >
                      <Edit2 size={13} />
                    </button>
                  )}

                  {c._id && (
                    <button
                      onClick={() => handleToggleActive(c)}
                      title={c.isActive !== false ? "Disable & Hide from Sitemap" : "Enable & Show in Sitemap"}
                      className="p-1 hover:bg-slate-200/60 rounded-md text-slate-500 transition cursor-pointer"
                    >
                      {c.isActive !== false ? <Eye size={13} /> : <EyeOff size={13} className="text-red-500" />}
                    </button>
                  )}

                  {c._id && (
                    <button
                      onClick={() => handleDeleteCity(c)}
                      title={`Delete ${c.name}`}
                      className="p-1 hover:bg-red-100 rounded-md text-slate-400 hover:text-red-600 transition cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                placeholder="Search by city, service, or URL..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-orange-500 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none focus:border-orange-500 cursor-pointer"
              >
                <option value="all">All Cities ({cities.length})</option>
                {cities.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.country})
                  </option>
                ))}
              </select>

              <button
                onClick={loadData}
                title="Refresh"
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 transition cursor-pointer"
              >
                <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              </button>
            </div>
          </div>

          {/* Table of City + Service Pages */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3.5">CITY / REGION</th>
                    <th className="px-5 py-3.5">SERVICE TARGET</th>
                    <th className="px-5 py-3.5">LIVE URL PATH</th>
                    <th className="px-5 py-3.5 text-center">STATUS</th>
                    <th className="px-5 py-3.5 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPages.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-12 text-center text-slate-400">
                        No matching city landing pages found.
                      </td>
                    </tr>
                  ) : (
                    filteredPages.map((page, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/70 transition">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <MapPin size={15} className={page.isActive ? "text-orange-500" : "text-slate-400"} />
                            <div>
                              <span className={`font-bold block ${page.isActive ? "text-slate-900" : "text-slate-400 line-through"}`}>
                                {page.cityName}
                              </span>
                              <span className="text-[11px] text-slate-400">
                                {page.state}, {page.country}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-3.5">
                          <span className="inline-block rounded-lg bg-orange-50 border border-orange-200/60 px-2.5 py-1 text-xs font-semibold text-orange-700">
                            {page.serviceName}
                          </span>
                        </td>

                        <td className="px-5 py-3.5">
                          <code className="text-xs font-mono text-slate-600 bg-slate-100 px-2 py-1 rounded-md">
                            {page.relativeUrl}
                          </code>
                        </td>

                        <td className="px-5 py-3.5 text-center">
                          {page.isActive ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                              <CheckCircle2 size={11} /> Live &amp; Indexed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500 border border-slate-200">
                              <EyeOff size={11} /> Disabled
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5 justify-end">
                            <button
                              onClick={() => handleCopy(page.url)}
                              title="Copy Full URL"
                              className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
                            >
                              {copiedUrl === page.url ? (
                                <Check size={14} className="text-emerald-600" />
                              ) : (
                                <Copy size={14} />
                              )}
                            </button>

                            <Link
                              href={page.relativeUrl}
                              target="_blank"
                              title="Open Live Page"
                              className="grid h-8 w-8 place-items-center rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white transition"
                            >
                              <ExternalLink size={14} />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ==================== TAB 2: ALL SITEMAP PAGES ==================== */}
      {activeTab === "sitemap" && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              {["All", "Core Pages", "Services", "City Pages", "Blogs", "Projects"].map((grp) => {
                const count =
                  grp === "All"
                    ? allSitemapEntries.length
                    : allSitemapEntries.filter((e) => e.group === grp).length;
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setSitemapGroupFilter(grp)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      sitemapGroupFilter === grp
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {grp} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-[240px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                placeholder="Search any sitemap URL..."
                value={sitemapSearch}
                onChange={(e) => setSitemapSearch(e.target.value)}
                className="w-full h-9 rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 text-xs sm:text-sm text-slate-800 outline-none focus:border-orange-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3.5">CATEGORY</th>
                    <th className="px-5 py-3.5">SITEMAP URL</th>
                    <th className="px-5 py-3.5 text-center">PRIORITY</th>
                    <th className="px-5 py-3.5 text-center">FREQ</th>
                    <th className="px-5 py-3.5 text-center">STATUS</th>
                    <th className="px-5 py-3.5 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSitemapEntries.map((entry, idx) => (
                    <tr key={`${entry.path}-${idx}`} className="hover:bg-slate-50/70 transition">
                      <td className="px-5 py-3">
                        <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                          {entry.group}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <code className="text-xs font-mono text-slate-700">{entry.url}</code>
                      </td>
                      <td className="px-5 py-3 text-center text-xs font-bold text-slate-600">
                        {entry.priority}
                      </td>
                      <td className="px-5 py-3 text-center text-xs text-slate-500 capitalize">
                        {entry.changeFrequency}
                      </td>
                      <td className="px-5 py-3 text-center">
                        {entry.isActive ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                            <CheckCircle2 size={11} /> Indexed
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500 border border-slate-200">
                            <EyeOff size={11} /> Hidden
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5 justify-end">
                          <button
                            onClick={() => handleCopy(entry.url)}
                            title="Copy Full URL"
                            className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                          >
                            {copiedUrl === entry.url ? (
                              <Check size={14} className="text-emerald-600" />
                            ) : (
                              <Copy size={14} />
                            )}
                          </button>
                          <Link
                            href={entry.path}
                            target="_blank"
                            title="Open Page"
                            className="grid h-8 w-8 place-items-center rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white transition"
                          >
                            <ExternalLink size={14} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit City Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-orange-500" />
                <h3 className="text-base font-bold text-slate-900">
                  {editingCityId ? "Edit City Details" : "Add New City to Local SEO"}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitCity} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City Name *</label>
                  <input
                    required
                    placeholder="e.g. Chandigarh, Ahmedabad"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">State / Region *</label>
                  <input
                    required
                    placeholder="e.g. Punjab, Gujarat"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Country</label>
                  <input
                    placeholder="India"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Local Phone (Optional)</label>
                  <input
                    placeholder="+91-9461560344"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hero Tagline</label>
                <input
                  placeholder="Premier Web Development & SEO in..."
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Popular Areas (comma separated)</label>
                <input
                  placeholder="Sector 17, IT Park, Mohali, Zirakpur"
                  value={formData.popularAreas}
                  onChange={(e) => setFormData({ ...formData, popularAreas: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Local SEO Keywords (comma separated)</label>
                <input
                  placeholder="web development company in chandigarh, best seo agency..."
                  value={formData.localKeywords}
                  onChange={(e) => setFormData({ ...formData, localKeywords: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={actionLoading}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-md shadow-orange-500/20 transition cursor-pointer"
                >
                  {actionLoading ? <RefreshCw size={14} className="animate-spin" /> : <Plus size={14} />}
                  <span>{editingCityId ? "Save Changes" : "Add City & Generate URLs"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
