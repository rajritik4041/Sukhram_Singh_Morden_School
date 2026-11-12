"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { useSchoolData } from "@/lib/store";
import {
  BookOpen,
  Library,
  Monitor,
  Tv,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function FacilitiesPage() {
  const { facilities } = useSchoolData();
  const [activeTab, setActiveTab] = useState<string>("all");

  const iconsMap: Record<string, React.ElementType> = {
    BookOpen,
    Library,
    Monitor,
    Tv,
    ShieldCheck,
    Activity,
  };

  const filtered = activeTab === "all"
    ? facilities
    : facilities.filter((f) => f.id === activeTab);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Campus & Facilities"
          subtitle="Explore our 21 learning classrooms, school library, computer laboratory, digital presentation boards, and verified sanitation infrastructure in Madhupur."
          badge="Infrastructure Overview"
          breadcrumbs={[{ label: "Campus & Facilities" }]}
          bgImage="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Directory-Listed Facilities Summary */}
        <section className="py-12 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="p-6 rounded-2xl bg-[#102A43] text-white flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Public Educational Directory Verified List</span>
                </div>
                <h3 className="text-xl font-serif-title font-bold text-white">
                  21 Classrooms • Library • Computer ICT • Pure Water & Sanitation
                </h3>
                <p className="text-xs text-slate-300">
                  Registered under UDISE Code: 09700319517 in Madhupur, Robertsganj, Sonbhadra.
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-3">
                <Link
                  href="/admissions"
                  className="px-5 py-2.5 bg-[#C6A15B] hover:bg-[#DFBE7A] text-[#102A43] font-bold text-xs uppercase tracking-wider rounded-lg transition-colors shadow"
                >
                  Apply for Admission
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Facility Navigation Pills */}
        <section className="py-6 bg-[#F7F8FA] border-b border-slate-200 sticky top-[73px] z-30 backdrop-blur-md bg-white/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs font-semibold">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  activeTab === "all"
                    ? "bg-[#102A43] text-white shadow"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                All Facilities ({facilities.length})
              </button>
              {facilities.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveTab(f.id)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                    activeTab === f.id
                      ? "bg-[#102A43] text-white shadow"
                      : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {f.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities Detailed Cards */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
            {filtered.map((facility, index) => {
              const IconF = iconsMap[facility.iconName] || BookOpen;
              const isEven = index % 2 === 0;

              return (
                <div
                  id={facility.slug}
                  key={facility.id}
                  className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow scroll-mt-36"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                      isEven ? "" : "lg:flex-row-reverse"
                    }`}
                  >
                    {/* Facility Image */}
                    <div
                      className={`lg:col-span-5 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={facility.image}
                          alt={facility.title}
                          className="w-full h-[320px] object-cover hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-3 left-3 bg-[#102A43]/90 text-[#C6A15B] text-xs font-bold px-3 py-1 rounded-md">
                          {facility.category}
                        </div>
                      </div>
                    </div>

                    {/* Facility Text Description */}
                    <div
                      className={`lg:col-span-7 space-y-4 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center shrink-0">
                          <IconF className="w-5 h-5 text-[#C6A15B]" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-widest text-[#176B67]">
                            {facility.category}
                          </span>
                          <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                            {facility.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm font-semibold text-[#176B67]">
                        {facility.tagline}
                      </p>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {facility.description}
                      </p>

                      {/* Feature Bullet Points */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {facility.features.map((feat, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-[#176B67] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      {facility.id === "playground" && (
                        <p className="text-[11px] text-amber-700 bg-amber-50 p-2.5 rounded-lg border border-amber-200 mt-2">
                          * Note: Outdoor sports activities are conducted in available open spaces; comprehensive sports field dimensions are subject to on-campus verification.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Clean Sanitation & Safety Callout */}
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-4">
            <ShieldCheck className="w-10 h-10 text-[#176B67] mx-auto" />
            <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
              Commitment to Student Health & Hygiene
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Our campus adheres to mandatory health and hygiene protocols. With tested potable drinking water points and separate sanitized toilets for boys and girls, we ensure that every child learns in dignity and comfort.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
              >
                <span>Schedule a Campus Visit</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

