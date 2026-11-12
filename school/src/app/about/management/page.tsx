"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { ShieldCheck, Users, Award, BookOpen, ArrowRight, Building, CheckCircle2 } from "lucide-react";
import { useSchoolData } from "@/lib/store";

export default function ManagementPage() {
  const { leadership } = useSchoolData();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Management & Governance"
          subtitle="Administrative stewardship, recognized governance, and institutional leadership."
          badge="School Governance"
          breadcrumbs={[
            { label: "About Institution", href: "/about" },
            { label: "Management" },
          ]}
        />

        {/* Governance Structure */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Institutional Governance
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                Private Unaided (Recognized) Administration
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sukhram Singh Modern Public School is governed by a dedicated School Management Committee (SMC) operating under the Private Unaided (Recognized) category. The management is entrusted with financial stewardship, infrastructure provision, faculty appointments, student safety compliance, and overarching strategic oversight.
            </p>

            <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800">
                  Institutional Scope: Elementary Education (Classes 1–8)
                </p>
                <p>
                  The administration ensures full compliance with statutory educational guidelines of the Uttar Pradesh state government, focusing on classroom safety, teacher qualifications, clean sanitation, and fair admissions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Profile Cards */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Executive Leadership
              </span>
              <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                Leadership Portfolios
              </h3>
              <p className="text-xs text-slate-500">
                Leadership perspectives representing school development
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {leadership.map((member) => (
                <div
                  key={member.id}
                  className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C6A15B] shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#102A43]/5 text-[#102A43]">
                          {member.isPendingVerification ? "Leadership Desk" : "Executive"}
                        </div>
                        <h4 className="text-lg font-serif-title font-bold text-[#102A43] mt-0.5">
                          {member.name}
                        </h4>
                        <p className="text-xs text-slate-500">{member.designation}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed italic border-l-2 border-[#C6A15B] pl-3">
                      “{member.messagePreview}”
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">
                      {member.qualifications}
                    </span>
                    <Link
                      href={
                        member.id === "chairman"
                          ? "/about/chairman-message"
                          : "/about/principal-message"
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
                    >
                      <span>Read Message</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Administrative Responsibilities */}
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <h3 className="text-xl font-serif-title font-bold text-[#102A43]">
              School Management Responsibilities
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Supervision of 21 learning classrooms and campus maintenance.",
                "Recruitment and professional development of 21 teachers.",
                "Enforcement of strict child welfare and clean sanitation protocols.",
                "Procurement of library books and digital computer equipment.",
                "Transparent management of admission enquiries and student records.",
                "Organizing annual sports days and cultural exhibitions.",
              ].map((resp, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-[#176B67] shrink-0 mt-0.5" />
                  <span>{resp}</span>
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

