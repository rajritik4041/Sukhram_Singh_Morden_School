import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Compass, BookOpen, Users, CheckCircle2, ArrowRight, Sparkles, HeartHandshake, FileCheck } from "lucide-react";

export default function TeachingMethodologyPage() {
  const pedagogicalPillars = [
    {
      title: "Interactive Classroom Engagement",
      description:
        "Replacing passive lecture routines with guided questioning, collaborative group dialogues, and student presentations that build articulation and confidence.",
      icon: Users,
    },
    {
      title: "Activity & Experiential Learning",
      description:
        "Utilizing physical teaching aids, science experiment kits, charts, maps, and practical measurement tasks so abstract principles become tangible.",
      icon: Compass,
    },
    {
      title: "Audio-Visual & Digital Boards",
      description:
        "Integrating digital presentation boards, animated educational videos, and multimedia demonstrations to explain intricate natural and scientific phenomena.",
      icon: Sparkles,
    },
    {
      title: "Diagnostic & Remedial Support",
      description:
        "Early identification of learning hurdles through daily homework review and unit quizzes, followed by dedicated remedial guidance during zero hours.",
      icon: FileCheck,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Teaching Methodology"
          subtitle="A student-centered pedagogical framework combining interactive inquiry, experiential activities, and continuous mentorship."
          badge="Pedagogy & Practice"
          breadcrumbs={[
            { label: "Academics", href: "/academics" },
            { label: "Teaching Methodology" },
          ]}
          bgImage="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Narrative Overview */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Instructional Philosophy
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                How We Nurture the Inquiring Mind
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              At Sukhram Singh Modern Public School, teaching is regarded as an inspiring partnership between teacher and learner. With a dedicated team of 21 educators serving 21 instructional classrooms, we cultivate an atmosphere where questions are celebrated and every child feels safe taking intellectual risks.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              Our pedagogical approach aligns with contemporary educational recommendations: emphasizing foundational literacy and numeracy in primary grades, followed by experiential, problem-solving inquiry throughout upper primary schooling.
            </p>
          </div>
        </section>

        {/* 4 Pillars Grid */}
        <section className="py-16 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Core Tenets
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#102A43]">
                Pillars of Our Pedagogy
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pedagogicalPillars.map((pillar) => {
                const IconP = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#102A43]/5 text-[#102A43] flex items-center justify-center">
                      <IconP className="w-6 h-6 text-[#C6A15B]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#102A43]">{pillar.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Parent Partnership */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
              Active Parental Partnership
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We hold regular quarterly Parent-Teacher Interaction Meetings (PTMs) to review test outcomes, attendance patterns, and behavioral milestones. Parents are welcomed as essential collaborators in their children&apos;s holistic growth.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/facilities"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#102A43] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#1A3E61] transition-colors"
              >
                <span>View Campus & Facilities</span>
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

