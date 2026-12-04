"use client";

import { useEffect, useState, useTransition } from "react";
import { Menu, Plus, Trash2, Save, X, CheckCircle2, AlertCircle } from "lucide-react";
import {
  fetchPublicSettings,
  updateSiteSettings,
  ServiceMenuCategory,
  SubNavbarLink,
} from "@/lib/settings-api";
import { serviceMenu as defaultServiceMenu } from "@/config/navigations";

export default function NavbarMegaMenuManager() {
  const [subNavbarLinks, setSubNavbarLinks] = useState<SubNavbarLink[]>([
    { label: "Website Design", href: "/services/website-design" },
    { label: "React & Next.js", href: "/services/reactjs-website-development" },
    { label: "WordPress", href: "/services/wordpress-website-development" },
    { label: "Shopify Store", href: "/services/shopify-website-development" },
    { label: "E-Commerce", href: "/services/ecommerce-website-development" },
    { label: "SEO Services", href: "/services/seo-services" },
    { label: "Digital Marketing", href: "/services/digital-marketing-services" },
    { label: "Support & Maintenance", href: "/services/website-maintenance" },
  ]);
  const [serviceMenuState, setServiceMenuState] =
    useState<ServiceMenuCategory[]>(defaultServiceMenu);

  const [navSuccess, setNavSuccess] = useState<string | null>(null);
  const [navError, setNavError] = useState<string | null>(null);
  const [isNavPending, startNavTransition] = useTransition();

  // Modals
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [newLinkHref, setNewLinkHref] = useState("/services");

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [newCatTitle, setNewCatTitle] = useState("");

  const [itemModalCatIdx, setItemModalCatIdx] = useState<number | null>(null);
  const [newItemLabel, setNewItemLabel] = useState("");
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemHref, setNewItemHref] = useState("/services");

  useEffect(() => {
    fetchPublicSettings().then((data) => {
      if (data?.subNavbarLinks && data.subNavbarLinks.length > 0) {
        setSubNavbarLinks(data.subNavbarLinks);
      }
      if (data?.serviceMenu && data.serviceMenu.length > 0) {
        setServiceMenuState(data.serviceMenu);
      }
    });
  }, []);

  const handleSave = () => {
    setNavSuccess(null);
    setNavError(null);
    startNavTransition(async () => {
      const res = await updateSiteSettings({
        subNavbarLinks,
        serviceMenu: serviceMenuState,
      });
      if (res.success) {
        setNavSuccess("Navbar & Mega Menu updated successfully!");
      } else {
        setNavError(res.message || "Failed to update Navbar & Mega Menu.");
      }
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
            <Menu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Navbar &amp; Services Mega Menu
            </h2>
            <p className="text-xs text-slate-500">
              Manage bottom sub-navbar links and the 4-column Services Mega Menu.
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={isNavPending}
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white px-4 py-2.5 text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{isNavPending ? "Saving..." : "Save Navbar & Menu"}</span>
        </button>
      </div>

      <div className="p-6 space-y-8">
        {navSuccess && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{navSuccess}</span>
          </div>
        )}
        {navError && (
          <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{navError}</span>
          </div>
        )}

        {/* 1. Sub-Navbar Links */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-800">
              Sub-Navbar Quick Links (Bottom Strip)
            </h3>
            <button
              type="button"
              onClick={() => {
                setNewLinkLabel("");
                setNewLinkHref("/services");
                setLinkModalOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-orange-50 hover:bg-orange-100 border border-orange-200 px-3 py-1.5 text-xs font-semibold text-orange-700 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Link
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {subNavbarLinks.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 bg-slate-50/50"
              >
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSubNavbarLinks((prev) =>
                      prev.map((row, i) => (i === idx ? { ...row, label: val } : row))
                    );
                  }}
                  className="w-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
                />
                <input
                  type="text"
                  value={item.href}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSubNavbarLinks((prev) =>
                      prev.map((row, i) => (i === idx ? { ...row, href: val } : row))
                    );
                  }}
                  className="w-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSubNavbarLinks((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                  title="Remove link"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Services Mega Menu Categories */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-800">
              Services Mega Menu Categories
            </h3>
            <button
              type="button"
              onClick={() => {
                setNewCatTitle("");
                setCatModalOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-orange-50 hover:bg-orange-100 border border-orange-200 px-3 py-1.5 text-xs font-semibold text-orange-700 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Category
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {serviceMenuState.map((cat, catIdx) => (
              <div
                key={catIdx}
                className="rounded-2xl border border-slate-200 p-4 bg-slate-50/40 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cat.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setServiceMenuState((prev) =>
                        prev.map((c, i) => (i === catIdx ? { ...c, title: val } : c))
                      );
                    }}
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold uppercase text-orange-700"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setNewItemLabel("");
                      setNewItemDesc("");
                      setNewItemHref("/services");
                      setItemModalCatIdx(catIdx);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-orange-50 hover:bg-orange-100 px-2.5 py-1.5 text-[11px] font-semibold text-orange-700 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Service
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setServiceMenuState((prev) => prev.filter((_, i) => i !== catIdx))
                    }
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    title="Remove category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  {cat.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-2 items-center bg-white p-2 rounded-xl border border-slate-200/80"
                    >
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) => {
                          const val = e.target.value;
                          setServiceMenuState((prev) =>
                            prev.map((c, i) =>
                              i === catIdx
                                ? {
                                    ...c,
                                    items: c.items.map((it, j) =>
                                      j === itemIdx ? { ...it, label: val } : it
                                    ),
                                  }
                                : c
                            )
                          );
                        }}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-800"
                      />
                      <input
                        type="text"
                        value={item.desc}
                        onChange={(e) => {
                          const val = e.target.value;
                          setServiceMenuState((prev) =>
                            prev.map((c, i) =>
                              i === catIdx
                                ? {
                                    ...c,
                                    items: c.items.map((it, j) =>
                                      j === itemIdx ? { ...it, desc: val } : it
                                    ),
                                  }
                                : c
                            )
                          );
                        }}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600"
                      />
                      <input
                        type="text"
                        value={item.href}
                        onChange={(e) => {
                          const val = e.target.value;
                          setServiceMenuState((prev) =>
                            prev.map((c, i) =>
                              i === catIdx
                                ? {
                                    ...c,
                                    items: c.items.map((it, j) =>
                                      j === itemIdx ? { ...it, href: val } : it
                                    ),
                                  }
                                : c
                            )
                          );
                        }}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setServiceMenuState((prev) =>
                            prev.map((c, i) =>
                              i === catIdx
                                ? { ...c, items: c.items.filter((_, j) => j !== itemIdx) }
                                : c
                            )
                          )
                        }
                        className="p-1 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal: Add Sub-Navbar Link */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Add Sub-Navbar Link</h3>
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Label</label>
                <input
                  type="text"
                  value={newLinkLabel}
                  onChange={(e) => setNewLinkLabel(e.target.value)}
                  placeholder="e.g. E-Commerce"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL / Path</label>
                <input
                  type="text"
                  value={newLinkHref}
                  onChange={(e) => setNewLinkHref(e.target.value)}
                  placeholder="/services/ecommerce-website-development"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!newLinkLabel.trim()) return;
                  setSubNavbarLinks((prev) => [
                    ...prev,
                    { label: newLinkLabel.trim(), href: newLinkHref.trim() || "/services" },
                  ]);
                  setLinkModalOpen(false);
                }}
                className="rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Add Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Mega Menu Category */}
      {catModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Add Mega Menu Category</h3>
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category Title</label>
              <input
                type="text"
                value={newCatTitle}
                onChange={(e) => setNewCatTitle(e.target.value)}
                placeholder="e.g. CLOUD & DEVOPS"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm uppercase"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!newCatTitle.trim()) return;
                  setServiceMenuState((prev) => [
                    ...prev,
                    { title: newCatTitle.trim().toUpperCase(), items: [] },
                  ]);
                  setCatModalOpen(false);
                }}
                className="rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Add Category
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Service Item to Category */}
      {itemModalCatIdx !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Add Service to {serviceMenuState[itemModalCatIdx]?.title}
              </h3>
              <button
                type="button"
                onClick={() => setItemModalCatIdx(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Service Name</label>
                <input
                  type="text"
                  value={newItemLabel}
                  onChange={(e) => setNewItemLabel(e.target.value)}
                  placeholder="e.g. Next.js Development"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Short Description</label>
                <input
                  type="text"
                  value={newItemDesc}
                  onChange={(e) => setNewItemDesc(e.target.value)}
                  placeholder="e.g. Fast SSR & SEO-ready apps"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">URL / Path</label>
                <input
                  type="text"
                  value={newItemHref}
                  onChange={(e) => setNewItemHref(e.target.value)}
                  placeholder="/services/nextjs-development"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setItemModalCatIdx(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!newItemLabel.trim()) return;
                  const targetIdx = itemModalCatIdx;
                  setServiceMenuState((prev) =>
                    prev.map((c, i) =>
                      i === targetIdx
                        ? {
                            ...c,
                            items: [
                              ...c.items,
                              {
                                label: newItemLabel.trim(),
                                desc: newItemDesc.trim(),
                                href: newItemHref.trim() || "/services",
                              },
                            ],
                          }
                        : c
                    )
                  );
                  setItemModalCatIdx(null);
                }}
                className="rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Add Service
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
