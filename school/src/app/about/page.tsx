"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import {
  ShieldCheck,
  Award,
  BookOpen,
  Users,
  Compass,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Sparkles,
} from "lucide-react";
import { useSchoolData } from "@/lib/store";

export default function AboutPage() {
  const { stats } = useSchoolData();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="About Our Institution"
          subtitle="A recognized co-educational public school in Madhupur, Robertsganj, committed to academic rigor, moral character, and student development."
          badge="Institutional Overview"
          breadcrumbs={[{ label: "About Institution" }]}
        />

        {/* Overview & Key Facts */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                    Founding Principles
                  </span>
                  <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                    Educating with Purpose Since 2014
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  <strong>Sukhram Singh Modern Public School</strong> is situated in Madhupur (Bat Bantara), within the Robertsganj block of Sonbhadra district, Uttar Pradesh. Established in 2014, the institution was founded to provide structured, values-grounded, and forward-looking education to boys and girls in Classes 1 through 8.
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  As a Private Unaided (Recognized) institution registered under Government UDISE Code <strong>09700319517</strong>, our school maintains strict adherence to educational standards. We offer a balanced curriculum where academic excellence is paired with physical training, moral education, digital literacy, and cultural enrichment.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 space-y-1">
                    <div className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                      Official UDISE Registration
                    </div>
                    <div className="text-base font-serif-title font-bold text-[#176B67]">
                      09700319517
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Recognized elementary co-educational institution
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 space-y-1">
                    <div className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                      Classes Instructed
                    </div>
                    <div className="text-base font-serif-title font-bold text-[#176B67]">
                      Classes 1 through 8
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Primary & Upper Primary Divisions
                    </p>
                  </div>
                </div>

                {/* Independent Sample Design Disclaimer */}
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>Note:</strong> This website is an independent sample design created for demonstration purposes only. It is not the official website of Sukhram Singh Modern Public School and has not been approved or endorsed by the school.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80"
                    alt="Campus Building"
                    className="w-full h-[400px] object-cover"
                  />
                </div>
                <div className="mt-4 p-4 rounded-xl bg-[#102A43] text-white space-y-1 text-xs">
                  <span className="text-[#C6A15B] font-bold uppercase tracking-wider">
                    Campus Location
                  </span>
                  <p className="text-slate-300">
                    Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh – 231216
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Directory Metrics Strip */}
        <section className="py-12 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-6 text-center max-w-xl mx-auto">
              <h3 className="text-xl font-serif-title font-bold text-[#102A43]">
                Official Directory Specifications
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Data recorded in public educational directories (subject to verification)
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 text-center shadow-sm">
                <div className="text-2xl font-serif-title font-bold text-[#102A43]">
                  {stats.students}
                </div>
                <div className="text-xs font-semibold text-slate-600 mt-1">
                  Enrolled Students
                </div>
                <div className="text-[10px] text-amber-600 mt-0.5">
                  {stats.isVerified ? "Verified Record" : "Directory Listed"}
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 text-center shadow-sm">
                <div className="text-2xl font-serif-title font-bold text-[#102A43]">
                  {stats.teachers}
                </div>
                <div className="text-xs font-semibold text-slate-600 mt-1">
                  Teaching Faculty
                </div>
                <div className="text-[10px] text-amber-600 mt-0.5">
                  {stats.isVerified ? "Verified Record" : "Directory Listed"}
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 text-center shadow-sm">
                <div className="text-2xl font-serif-title font-bold text-[#102A43]">
                  {stats.classrooms}
                </div>
                <div className="text-xs font-semibold text-slate-600 mt-1">
                  Classrooms
                </div>
                <div className="text-[10px] text-amber-600 mt-0.5">
                  {stats.isVerified ? "Verified Record" : "Directory Listed"}
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 text-center shadow-sm">
                <div className="text-2xl font-serif-title font-bold text-[#102A43]">
                  {stats.established}
                </div>
                <div className="text-xs font-semibold text-slate-600 mt-1">
                  Established Year
                </div>
                <div className="text-[10px] text-emerald-600 mt-0.5">Official Record</div>
              </div>
            </div>
          </div>
        </section>

        {/* Sub-Section Navigation Hub */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-10 text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Explore Further
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#102A43]">
                Institutional Information Chapters
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "History & Legacy",
                  desc: "Chronicle of foundation, development, and service to Sonbhadra since 2014.",
                  href: "/about/history",
                  icon: Calendar,
                },
                {
                  title: "Vision & Mission",
                  desc: "Core values, educational tenets, and strategic development goals.",
                  href: "/about/vision-mission",
                  icon: Compass,
                },
                {
                  title: "Management & Governance",
                  desc: "Institutional governance framework and administrative oversight.",
                  href: "/about/management",
                  icon: Users,
                },
                {
                  title: "Leadership Messages",
                  desc: "Editorial perspectives from the Chairman and Principal desks.",
                  href: "/about/principal-message",
                  icon: Award,
                },
              ].map((card) => {
                const IconC = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200 hover:border-[#C6A15B] hover:shadow-lg transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-lg bg-[#102A43]/5 text-[#102A43] group-hover:bg-[#102A43] group-hover:text-[#C6A15B] flex items-center justify-center transition-colors">
                        <IconC className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#102A43] group-hover:text-[#176B67] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                    <div className="pt-4 flex items-center gap-1.5 text-xs font-bold text-[#102A43] group-hover:text-[#C6A15B] transition-colors">
                      <span>Read chapter</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

