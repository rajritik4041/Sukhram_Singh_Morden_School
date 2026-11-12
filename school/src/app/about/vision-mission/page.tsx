import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Sparkles, Compass, Heart, Shield, BookOpen, Users, CheckCircle, ArrowRight } from "lucide-react";

export default function VisionMissionPage() {
  const coreValues = [
    {
      title: "Integrity & Truth (सत्य और निष्ठा)",
      description:
        "Instilling honesty, moral courage, and responsibility in every thought, word, and deed.",
      icon: Shield,
    },
    {
      title: "Academic Diligence (ज्ञान और परिश्रम)",
      description:
        "Fostering disciplined study habits, intellectual curiosity, and joy in discovering new ideas.",
      icon: BookOpen,
    },
    {
      title: "Mutual Respect & Empathy (सहानुभूति)",
      description:
        "Respect for peers, teachers, family, and the cultural diversity of our nation.",
      icon: Heart,
    },
    {
      title: "Civic Duty & Community Service (सेवा भाव)",
      description:
        "Cultivating pride in national heritage, civic hygiene, and community welfare in Sonbhadra.",
      icon: Users,
    },
  ];

  const objectives = [
    "To provide structured foundational literacy and numeracy across Classes 1 through 5.",
    "To build analytical and scientific curiosity in upper primary schooling (Classes 6 through 8).",
    "To maintain high safety, hygiene, and clean sanitation standards for all enrolled students.",
    "To integrate digital learning and computer infrastructure into weekly instructional routines.",
    "To nurture athletic, cultural, and public speaking skills through regular co-curricular programs.",
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Vision & Mission"
          subtitle="The foundational philosophies, core values, and educational objectives guiding our school community."
          badge="Guiding Principles"
          breadcrumbs={[
            { label: "About Institution", href: "/about" },
            { label: "Vision & Mission" },
          ]}
        />

        {/* Vision & Mission Statements */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Vision Card */}
              <div className="p-8 rounded-2xl bg-[#102A43] text-white space-y-4 shadow-xl border-t-4 border-[#C6A15B]">
                <div className="w-12 h-12 rounded-xl bg-[#C6A15B]/20 text-[#C6A15B] flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-serif-title font-bold text-white">
                  Our Vision
                </h2>
                <blockquote className="text-base sm:text-lg text-slate-100 italic leading-relaxed border-l-2 border-[#C6A15B] pl-4">
                  “To inspire young minds to become confident, responsible and knowledgeable individuals.”
                </blockquote>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We aspire to be a nurturing educational home where children develop the self-assurance to dream boldly and the moral grounding to act responsibly in all facets of life.
                </p>
              </div>

              {/* Mission Card */}
              <div className="p-8 rounded-2xl bg-[#176B67] text-white space-y-4 shadow-xl border-t-4 border-[#C6A15B]">
                <div className="w-12 h-12 rounded-xl bg-white/20 text-[#C6A15B] flex items-center justify-center">
                  <Compass className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-serif-title font-bold text-white">
                  Our Mission
                </h2>
                <blockquote className="text-base sm:text-lg text-slate-100 italic leading-relaxed border-l-2 border-[#C6A15B] pl-4">
                  “To provide a supportive learning environment that encourages academic development, creativity, discipline and strong values.”
                </blockquote>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Through 21 dedicated learning classrooms, committed faculty mentorship, and active student participation, our mission translates into daily formative impact.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 text-center text-xs text-slate-500">
              * Note: These statements express the guiding philosophy of Sukhram Singh Modern Public School and are subject to formal confirmation by the School Management Committee.
            </div>
          </div>
        </section>

        {/* Core Institutional Values */}
        <section className="py-16 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Moral Bedrock
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#102A43]">
                Our Core Values
              </h3>
              <p className="text-sm text-slate-600">
                Four pillars that shape daily student interactions, morning assemblies, and academic discipline.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((val) => {
                const IconV = val.icon;
                return (
                  <div
                    key={val.title}
                    className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center">
                      <IconV className="w-5 h-5 text-[#C6A15B]" />
                    </div>
                    <h4 className="text-sm font-bold text-[#102A43]">{val.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Educational Objectives */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Actionable Goals
              </span>
              <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                Strategic Educational Objectives
              </h3>
            </div>

            <div className="space-y-3">
              {objectives.map((obj, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#F7F8FA] border border-slate-200"
                >
                  <CheckCircle className="w-5 h-5 text-[#176B67] shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 leading-relaxed font-medium">
                    {obj}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-6 text-center">
              <Link
                href="/about/management"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#176B67] transition-colors"
              >
                <span>Learn About School Management</span>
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

