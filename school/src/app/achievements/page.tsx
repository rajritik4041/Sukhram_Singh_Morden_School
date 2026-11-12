"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { useSchoolData } from "@/lib/store";
import { Award, Trophy, Medal, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export default function AchievementsPage() {
  const { achievements } = useSchoolData();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Student Achievements"
          subtitle="Honoring hard work, sportsmanship, and commendable performance in local academic, athletic, and cultural forums."
          badge="Honors & Laurels"
          breadcrumbs={[{ label: "Achievements" }]}
          bgImage="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Narrative & Authenticity Note */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Institutional Pride
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                Recognizing Student Dedication & Effort
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              At Sukhram Singh Modern Public School, we celebrate every milestone of progress. Whether participating in block-level track and field meets, achieving academic distinction in annual examinations, or presenting essays on civic duty, our students demonstrate exemplary character and discipline.
            </p>

            <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 text-xs text-slate-600">
              <strong className="text-slate-800">Authenticity Commitment:</strong> Records presented below correspond to recognized institutional, block, and inter-school events. School administration maintains verified certification records at the campus office.
            </div>
          </div>
        </section>

        {/* Achievements Grid */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {achievements.map((item) => (
                <div
                  key={item.id}
                  className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-start gap-5"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#102A43] text-[#C6A15B] flex items-center justify-center shrink-0 shadow">
                    <Trophy className="w-7 h-7" />
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#C6A15B]/20 text-[#102A43]">
                        {item.badgeText}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        Year: {item.year}
                      </span>
                    </div>

                    <h3 className="text-lg font-serif-title font-bold text-[#102A43]">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-2 text-[11px] font-semibold text-[#176B67] uppercase tracking-wider">
                      Category: {item.category}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

