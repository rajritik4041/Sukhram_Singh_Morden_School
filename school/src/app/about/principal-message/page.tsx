"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { ShieldCheck, GraduationCap, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { useSchoolData } from "@/lib/store";

export default function PrincipalMessagePage() {
  const { leadership } = useSchoolData();
  const principal = leadership.find((m) => m.id === "principal") || leadership[1];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Principal's Message"
          subtitle="Academic vision, pedagogical ethos, and welcoming address to students and parents."
          badge="From the Principal's Desk"
          breadcrumbs={[
            { label: "About Institution", href: "/about" },
            { label: "Principal's Message" },
          ]}
        />

        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Leader Portrait Card */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={principal.image}
                    alt="Principal"
                    className="w-full h-80 object-cover"
                  />
                  <div className="p-4 bg-[#102A43] text-white">
                    <h3 className="text-base font-serif-title font-bold text-white">
                      {principal.name}
                    </h3>
                    <p className="text-xs text-[#C6A15B] mt-0.5">{principal.designation}</p>
                    <p className="text-[11px] text-slate-400 mt-2">
                      Sukhram Singh Modern Public School, Madhupur
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 text-xs text-slate-500 space-y-1">
                  <p className="font-semibold text-slate-700">Academic Desk Notice:</p>
                  <p>
                    Official named biography and personal portrait are subject to management confirmation before publication.
                  </p>
                </div>
              </div>

              {/* Message Editorial Body */}
              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-2 border-b border-slate-200 pb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                    Academic Direction
                  </span>
                  <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                    “Cultivating Curious Minds & Disciplined Hearts”
                  </h2>
                </div>

                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-4 font-light">
                  <p>
                    Dear Students, Parents, and Guardians,
                  </p>

                  <p>
                    It is an immense privilege to welcome you to Sukhram Singh Modern Public School. An elementary school is far more than a set of classrooms; it is the formative cradle where young individuals first discover their strengths, learn to work in harmony with others, and cultivate the courage to explore the unknown.
                  </p>

                  <p>
                    Our pedagogical approach centers on three fundamental pillars:
                  </p>

                  <div className="space-y-2 pl-2">
                    <div className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] shrink-0 mt-2" />
                      <p>
                        <strong>Foundational Fluency:</strong> Ensuring that children in Classes 1–5 achieve effortless reading comprehension in both Hindi and English, alongside solid mathematical numeracy.
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] shrink-0 mt-2" />
                      <p>
                        <strong>Conceptual Inquiry:</strong> Encouraging upper primary learners (Classes 6–8) to ask questions, experiment scientifically, and examine the world around them through rational observation.
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] shrink-0 mt-2" />
                      <p>
                        <strong>Value-Based Discipline:</strong> Embedding punctuality, truthfulness, mutual respect, and hygiene into the daily fabric of school life.
                      </p>
                    </div>
                  </div>

                  <p>
                    We maintain an open-door policy for parents and look forward to your active involvement in parent-teacher interactions. Together, we can guide our students toward bright, fulfilling futures.
                  </p>
                </div>

                {/* Signature Area */}
                <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-serif-title font-bold text-lg text-[#102A43]">
                      Office of the Principal
                    </p>
                    <p className="text-xs text-slate-500">
                      Sukhram Singh Modern Public School
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Madhupur, Bat Bantara, Robertsganj, Sonbhadra – 231216
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="inline-block px-3 py-1 rounded bg-[#102A43]/5 text-[#102A43] font-serif text-sm italic font-semibold">
                      [Principal&apos;s Seal]
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <Link
                    href="/academics"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
                  >
                    <span>Explore Our Academic Structure</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

