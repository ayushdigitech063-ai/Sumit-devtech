"use client";

import { useEffect, useState, useTransition } from "react";
import {
  ShieldCheck,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Edit3,
  Power,
  X,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { useAdminSession } from "@/app/component/adminComponent/AdminSession";

type TeamAdmin = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "editor";
  permissions: string[];
  isActive: boolean;
  lastLoginAt?: string;
  createdAt?: string;
};

const ALL_MODULES = [
  { key: "blogs", label: "Blogs & Articles" },
  { key: "leads", label: "Leads & Inquiries" },
  { key: "services", label: "Dynamic Services" },
  { key: "projects", label: "Projects" },
  { key: "packages", label: "Packages" },
  { key: "careers", label: "Careers & Jobs" },
  { key: "team", label: "Team Members" },
  { key: "testimonials", label: "Testimonials" },
  { key: "home", label: "Home Page" },
  { key: "settings", label: "Site Settings" },
];

export default function TeamAccessPage() {
  const { user } = useAdminSession();
  const [admins, setAdmins] = useState<TeamAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal / Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "editor">("editor");
  const [permissions, setPermissions] = useState<string[]>(["blogs"]);
  const [isActive, setIsActive] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";

  const fetchAdmins = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/admins`, { credentials: "include" });
      const data = await res.json();
      if (res.ok && data.success) {
        setAdmins(data.data || []);
      } else {
        setError(data.message || "Failed to load team access list.");
      }
    } catch {
      setError("Network error while loading team list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin") {
      fetchAdmins();
    } else {
      setLoading(false);
    }
  }, [user?.role]);

  if (user?.role !== "admin") {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm font-semibold text-red-700">
        Access Denied: Only Super Admin can manage team members and permissions.
      </div>
    );
  }

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setEmail("");
    setPassword("");
    setRole("editor");
    setPermissions(["blogs"]);
    setIsActive(true);
    setShowForm(false);
  };

  const openEdit = (member: TeamAdmin) => {
    setEditingId(member._id);
    setName(member.name);
    setEmail(member.email);
    setPassword("");
    setRole(member.role);
    setPermissions(member.permissions || []);
    setIsActive(member.isActive);
    setShowForm(true);
    setError(null);
    setSuccess(null);
  };

  const togglePerm = (key: string) => {
    setPermissions((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    startTransition(async () => {
      try {
        const url = editingId
          ? `${API_BASE}/auth/admins/${editingId}`
          : `${API_BASE}/auth/admins`;
        const method = editingId ? "PUT" : "POST";

        const body: Record<string, unknown> = {
          name,
          email,
          role,
          permissions,
          isActive,
        };
        if (password.trim()) {
          body.password = password.trim();
        }

        const res = await fetch(url, {
          method,
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(body),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.message || "Failed to save team member.");
          return;
        }
        setSuccess(editingId ? "Team member updated!" : "New team member created!");
        resetForm();
        fetchAdmins();
      } catch {
        setError("Network error while saving.");
      }
    });
  };

  const handleToggleActive = async (member: TeamAdmin) => {
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch(`${API_BASE}/auth/admins/${member._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ isActive: !member.isActive }),
      });
      if (res.ok) {
        setSuccess(`${member.name} is now ${!member.isActive ? "Active" : "Deactivated"}.`);
        fetchAdmins();
      }
    } catch {
      setError("Failed to update status.");
    }
  };

  const handleDelete = async (member: TeamAdmin) => {
    if (!confirm(`Remove ${member.name} (${member.email})?`)) return;
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch(`${API_BASE}/auth/admins/${member._id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess("Team member removed.");
        fetchAdmins();
      } else {
        setError(data.message || "Failed to remove member.");
      }
    } catch {
      setError("Failed to remove member.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-orange-600" />
            Team &amp; Sub-Admin Access
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Create sub-admins for your Blog, SEO, or Sales team. Blog team login URL:{" "}
            <code className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-orange-700">
              /admin/blog/login
            </code>
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          Add Team Member
        </button>
      </div>

      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-5"
          >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">
              {editingId ? "Edit Team Member" : "Add New Team Member"}
            </h2>
            <button
              type="button"
              onClick={resetForm}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul (Blog Writer)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="blogteam@websitedevelopmentcompany4u.com"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Password {editingId ? "(Leave blank to keep unchanged)" : "(Min 6 chars)"}
              </label>
              <input
                type="password"
                required={!editingId}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as "admin" | "editor")}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white"
              >
                <option value="editor">Sub-Admin / Team Member (Restricted)</option>
                <option value="admin">Super Admin (Full Access)</option>
              </select>
            </div>
          </div>

          {role === "editor" && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Allowed Modules (What they can see &amp; manage)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                {ALL_MODULES.map((mod) => {
                  const checked = permissions.includes(mod.key);
                  return (
                    <label
                      key={mod.key}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer transition ${
                        checked
                          ? "border-orange-300 bg-orange-50 text-orange-800"
                          : "border-slate-200 bg-slate-50/50 text-slate-600"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePerm(mod.key)}
                        className="accent-orange-600"
                      />
                      <span>{mod.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="accent-emerald-600 w-4 h-4"
              />
              <span>Account Active (Can Login)</span>
            </label>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2 text-xs font-bold text-white shadow-sm cursor-pointer disabled:opacity-60"
              >
                {isPending ? "Saving..." : editingId ? "Update Member" : "Create Member"}
              </button>
            </div>
          </div>
          </form>
        </div>
      )}

      {/* Team List */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading team members...</div>
        ) : admins.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">No team members found.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {admins.map((member) => (
              <div
                key={member._id}
                className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50/50"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-slate-900 text-sm">{member.name}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        member.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {member.role === "admin" ? "Super Admin" : "Sub-Admin"}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        member.isActive
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {member.isActive ? "Active" : "Deactivated"}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">{member.email}</div>
                  {member.role === "editor" && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {(member.permissions || []).map((p) => (
                        <span
                          key={p}
                          className="rounded-md bg-orange-50 border border-orange-200/70 px-2 py-0.5 text-[11px] font-semibold text-orange-700 capitalize"
                        >
                          {p}
                        </span>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          const loginPath =
                            (member.permissions || []).length === 1 &&
                            member.permissions[0] === "blogs"
                              ? "/admin/blog/login"
                              : "/admin/login";
                          const fullUrl =
                            typeof window !== "undefined"
                              ? `${window.location.origin}${loginPath}`
                              : loginPath;
                          navigator.clipboard?.writeText(fullUrl);
                          setCopiedId(member._id);
                          setTimeout(() => setCopiedId(null), 2000);
                        }}
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 hover:bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-700 cursor-pointer"
                        title="Copy Login Link"
                      >
                        {copiedId === member._id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>
                              {(member.permissions || []).length === 1 &&
                              member.permissions[0] === "blogs"
                                ? "/admin/blog/login"
                                : "/admin/login"}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(member)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      member.isActive
                        ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                        : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    {member.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(member)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  {member._id !== user.id && (
                    <button
                      type="button"
                      onClick={() => handleDelete(member)}
                      className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Remove member"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
