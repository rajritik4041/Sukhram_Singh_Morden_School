"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Award, ShieldCheck, ArrowRight, Calendar, Sparkles } from "lucide-react";
import { useSchoolData } from "@/lib/store";

export default function ChairmanMessagePage() {
  const { leadership } = useSchoolData();
  const chairman = leadership.find((m) => m.id === "chairman") || leadership[0];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Chairman's Message"
          subtitle="A perspective on institutional foundation, values, and community commitment in Sonbhadra."
          badge="Leadership Address"
          breadcrumbs={[
            { label: "About Institution", href: "/about" },
            { label: "Chairman's Message" },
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
                    src={chairman.image}
                    alt="Chairman"
                    className="w-full h-80 object-cover"
                  />
                  <div className="p-4 bg-[#102A43] text-white">
                    <h3 className="text-base font-serif-title font-bold text-white">
                      {chairman.name}
                    </h3>
                    <p className="text-xs text-[#C6A15B] mt-0.5">{chairman.designation}</p>
                    <p className="text-[11px] text-slate-400 mt-2">
                      Sukhram Singh Modern Public School, Madhupur
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 text-xs text-slate-500 space-y-1">
                  <p className="font-semibold text-slate-700">Governance Desk Notice:</p>
                  <p>
                    Official named biography and personal portrait are subject to management confirmation before publication.
                  </p>
                </div>
              </div>

              {/* Message Editorial Body */}
              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-2 border-b border-slate-200 pb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                    Founder&apos;s Perspective
                  </span>
                  <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                    “Nurturing Character, Fostering Knowledge”
                  </h2>
                </div>

                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-4 font-light">
                  <p>
                    Welcome to the official portal of Sukhram Singh Modern Public School. Founded in 2014, our institution was born out of an earnest aspiration: to provide children in Madhupur, Bat Bantara, and the wider Robertsganj region with a structured, disciplined, and genuinely uplifting elementary education.
                  </p>

                  <p>
                    In an increasingly complex world, academic capability alone is insufficient. We are firmly committed to nurturing moral rectitude, empathy, and national pride in our students. Every child who enters our school is provided with equal encouragement, regardless of their background, and guided toward developing both intellect and heart.
                  </p>

                  <p>
                    Over the years, our campus has expanded to house 21 dedicated learning classrooms, modern sanitation infrastructure, clean drinking water amenities, and foundational computer systems. We continue to invest in our teaching faculty of 21 educators, equipping them with contemporary teaching methodologies that stimulate student curiosity.
                  </p>

                  <p>
                    We extend our deepest gratitude to the parents of Madhupur for placing their trust in us. We invite you to be active partners in this educational voyage, ensuring our students flourish into responsible, knowledgeable citizens of our country.
                  </p>
                </div>

                {/* Signature Area */}
                <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-serif-title font-bold text-lg text-[#102A43]">
                      Office of the Chairman
                    </p>
                    <p className="text-xs text-slate-500">
                      School Management Committee
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Sukhram Singh Modern Public School, Madhupur
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="inline-block px-3 py-1 rounded bg-[#102A43]/5 text-[#102A43] font-serif text-sm italic font-semibold">
                      [Official Seal]
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <Link
                    href="/about/principal-message"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
                  >
                    <span>Read Principal&apos;s Message</span>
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

