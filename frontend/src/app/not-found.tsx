import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#faf9f6] via-white to-white py-24 px-4 flex items-center justify-center">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 border border-orange-200/70 text-accent">
          <Compass size={32} />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Error 404</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
          The page you are looking for might have been moved or is temporarily unavailable. Explore our services or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:opacity-95 transition"
          >
            <ArrowLeft size={15} />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-xs sm:text-sm font-bold text-slate-800 hover:border-accent hover:text-accent transition"
          >
            Browse All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
