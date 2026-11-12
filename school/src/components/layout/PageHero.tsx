import React from "react";
import Breadcrumb, { BreadcrumbItem } from "./Breadcrumb";
import { ShieldCheck, Sparkles } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs: BreadcrumbItem[];
  bgImage?: string;
}

export default function PageHero({
  title,
  subtitle,
  badge = "Institutional Profile",
  breadcrumbs,
  bgImage = "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1800&q=80",
}: PageHeroProps) {
  return (
    <div className="relative bg-[#102A43] text-white overflow-hidden border-b-4 border-[#C6A15B]">
      {/* Background Image with Deep Navy Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-20 scale-105 transition-transform duration-1000 ease-out"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Decorative Gradient Shading */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] via-[#102A43]/90 to-[#176B67]/40" />

      {/* Subtle Pattern Grid */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#C6A15B 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-12 md:py-16">
        {/* Breadcrumb row */}
        <div className="mb-4">
          <Breadcrumb items={breadcrumbs} variant="dark" />
        </div>

        <div className="max-w-3xl space-y-3">
          {/* Badge & UDISE tag */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#102A43]">
              <Sparkles className="w-3 h-3" />
              <span>{badge}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 text-slate-200 border border-white/15">
              <ShieldCheck className="w-3 h-3 text-[#C6A15B]" />
              <span>UDISE: 09700319517 • Est. 2014</span>
            </span>
          </div>

          {/* Page Title with Playfair Display */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif-title font-bold text-white tracking-tight leading-tight">
            {title}
          </h1>

          {/* Subtitle / Description */}
          {subtitle && (
            <p className="text-sm sm:text-base text-slate-200 font-light leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}

          {/* Decorative Gold Line */}
          <div className="flex items-center gap-2 pt-2">
            <div className="h-1 w-16 bg-[#C6A15B] rounded-full" />
            <div className="h-1 w-3 bg-[#C6A15B]/50 rounded-full" />
            <div className="h-1 w-1.5 bg-[#C6A15B]/30 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

