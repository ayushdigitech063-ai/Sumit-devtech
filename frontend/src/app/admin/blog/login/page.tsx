"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FileText, Lock, Mail } from "lucide-react";
import { loginRequest } from "@/lib/auth-api";

export default function BlogTeamLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await loginRequest(email, password);
      const user = res.user;
      if (user.role !== "admin" && !(user.permissions || []).includes("blogs")) {
        setError("You do not have permission to access the Blog Portal.");
        setSubmitting(false);
        return;
      }
      router.replace("/admin/blogs");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1222] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#11192e] p-8 shadow-2xl text-white">
        <div className="flex flex-col items-center text-center mb-8">
          <Image
            src="/images/logo-white-text.png"
            alt="Sumit DevTech"
            width={180}
            height={44}
            className="h-10 w-auto object-contain mb-4"
            priority
          />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-300 mb-3">
            <FileText className="w-3.5 h-3.5" />
            Blog Team Portal
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight">Sign in to Blog Dashboard</h1>
          <p className="text-xs text-slate-400 mt-1">
            Use the credentials provided by your Super Admin.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="writer@websitedevelopmentcompany4u.com"
                className="w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-orange-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-orange-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-orange-600 hover:bg-orange-500 py-3 text-sm font-bold text-white shadow-lg shadow-orange-600/20 transition cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign In to Blogs"}
          </button>
        </form>
      </div>
    </div>
  );
}
