import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Layers, BookOpen, Compass, ArrowRight, Monitor, Atom, Globe2, Calculator, CheckCircle2 } from "lucide-react";

export default function UpperPrimaryEducationPage() {
  const upperSubjects = [
    {
      name: "Mathematics",
      desc: "Algebraic concepts, geometry, integers, fractions, data handling, and structured analytical problem-solving.",
      icon: Calculator,
    },
    {
      name: "General Science",
      desc: "Physics, chemistry, and biology foundations: light, electricity, living organisms, ecosystems, and experiments.",
      icon: Atom,
    },
    {
      name: "Social Science",
      desc: "History of ancient & modern India, geography, constitution, civics, democratic systems, and map reading.",
      icon: Globe2,
    },
    {
      name: "Languages (Hindi & English)",
      desc: "Advanced literature appreciation, essay writing, letter drafting, reading comprehension, and grammar rules.",
      icon: BookOpen,
    },
    {
      name: "Computer Science & ICT",
      desc: "Computer basics, word processing, presentation tools, internet safety, and algorithmic problem-solving in the lab.",
      icon: Monitor,
    },
    {
      name: "Moral Education & General Knowledge",
      desc: "Current affairs, ethical reasoning, personality development, environmental conservation, and civic values.",
      icon: Compass,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Upper Primary Education"
          subtitle="Classes 6 to 8: Preparing adolescent learners through conceptual mathematics, scientific inquiry, language mastery, and analytical thinking."
          badge="Middle School Stage"
          breadcrumbs={[
            { label: "Academics", href: "/academics" },
            { label: "Upper Primary Education" },
          ]}
          bgImage="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Overview */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Classes 6, 7 & 8 (Ages 11 to 14)
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                Conceptual Depth & Analytical Reasoning
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              The Upper Primary division marks an imperative cognitive transition. Students move beyond basic factual memorization into disciplined conceptual reasoning, experimental science, abstract mathematical problem solving, and nuanced language comprehension.
            </p>

            <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-slate-800">
                Curricular Verification Notice:
              </p>
              <p>
                Specific subject offerings, third language electives (such as Sanskrit), and examination guidelines are subject to formal confirmation by school management prior to each academic term.
              </p>
            </div>
          </div>
        </section>

        {/* Subjects Grid */}
        <section className="py-16 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Disciplined Subjects
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#102A43]">
                Upper Primary Curricular Structure
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upperSubjects.map((sub) => {
                const IconS = sub.icon;
                return (
                  <div
                    key={sub.name}
                    className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center">
                      <IconS className="w-5 h-5 text-[#C6A15B]" />
                    </div>
                    <h4 className="text-base font-bold text-[#102A43]">{sub.name}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{sub.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Next Step Links */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-serif-title font-bold text-[#102A43]">
                Curious about our pedagogical techniques?
              </h4>
              <p className="text-xs text-slate-500">
                Learn how our faculty teaches, assesses, and supports learners.
              </p>
            </div>
            <Link
              href="/academics/teaching-methodology"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#102A43] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#1A3E61] transition-colors"
            >
              <span>Teaching Methodology</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

