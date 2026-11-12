"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { FileText, Download, ShieldCheck, CheckCircle2, HelpCircle, ArrowRight, Printer, AlertCircle } from "lucide-react";

export default function FeeStructurePage() {
  const handleDownloadNotice = () => {
    const content =
      `SUKHRAM SINGH MODERN PUBLIC SCHOOL, MADHUPUR, SONBHADRA\n` +
      `UDISE: 09700319517 | ESTD: 2014 | CLASSES: 1 TO 8\n\n` +
      `OFFICIAL FEE POLICY & STRUCTURE GUIDELINES (ACADEMIC SESSION 2025–2026)\n\n` +
      `1. REGULATORY COMPLIANCE:\n` +
      `   Fees are established under the Private Unaided Recognized institutional guidelines\n` +
      `   as prescribed by the Department of Basic Education, Uttar Pradesh.\n\n` +
      `2. FEE HEADS:\n` +
      `   - One-time Admission / Registration Fee (at entry)\n` +
      `   - Monthly / Quarterly Tuition Fee (Class-specific for Classes 1 to 8)\n` +
      `   - Annual Examination & Evaluation Charges\n` +
      `   - Computer & ICT Lab Maintenance Fee (Upper Primary)\n\n` +
      `3. TRANSPARENCY NOTICE:\n` +
      `   Detailed class-wise fee tables, concession categories, and installment schedules\n` +
      `   are provided at the school administrative counter in Madhupur.\n\n` +
      `Office Hours: Monday to Saturday (8:00 AM – 2:30 PM)\n` +
      `Issued under authority of School Management Committee.`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "SSMPS_Fee_Policy_2025-26.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Fee Structure & Guidelines"
          subtitle="Transparent, regulatory-compliant elementary education fee guidelines for Classes 1 through 8."
          badge="Tuition & Policies"
          breadcrumbs={[
            { label: "Admissions", href: "/admissions" },
            { label: "Fee Structure" },
          ]}
        />

        {/* Policy Overview & Transparency Statement */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Institutional Policy
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                Affordable, Transparent Elementary Education
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sukhram Singh Modern Public School operates with a clear commitment to community accessibility. In adherence to our institutional guidelines and ethical standards, fee schedules are kept modest and fair to ensure children across Madhupur and Robertsganj receive high-standard foundational schooling.
            </p>

            {/* Official Content Integrity Alert */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-800 space-y-1">
                <p className="font-bold">
                  Official Content Accuracy & Fee Schedule Policy:
                </p>
                <p>
                  In accordance with institutional guidelines, exact rupee figures for monthly tuition and development levies are not published online to prevent discrepancies. Official printed fee sheets approved by the School Management Committee are provided directly to parents during admission counseling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Fee Heads Breakdown */}
        <section className="py-16 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Structure Elements
              </span>
              <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                Approved Fee Heads (Classes 1–8)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center font-bold">
                  01
                </div>
                <h4 className="text-base font-bold text-[#102A43]">
                  Registration & Admission Fee
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  One-time nominal processing charge payable at the time of initial enrollment into the school roll.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center font-bold">
                  02
                </div>
                <h4 className="text-base font-bold text-[#102A43]">
                  Quarterly / Monthly Tuition Fee
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Class-specific instructional charge covering regular syllabus teaching across Primary (1–5) and Upper Primary (6–8) divisions.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center font-bold">
                  03
                </div>
                <h4 className="text-base font-bold text-[#102A43]">
                  Examination & Assessment Fee
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Covers periodic assessment papers, progress cards, evaluation sheets, and report card preparation.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center font-bold">
                  04
                </div>
                <h4 className="text-base font-bold text-[#102A43]">
                  Computer & Lab Maintenance
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Supports maintenance of desktop computer laboratory systems and digital learning boards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Downloadable Official Fee Policy Document */}
        <section id="downloads" className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8">
            <div className="p-8 rounded-3xl bg-[#102A43] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border-l-4 border-[#C6A15B]">
              <div className="space-y-2 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-[#C6A15B]">
                  <FileText className="w-4 h-4" />
                  <span>OFFICIAL DOCUMENT DOWNLOAD</span>
                </div>
                <h3 className="text-xl font-serif-title font-bold text-white">
                  Fee Policy & Payment Instruction Notice
                </h3>
                <p className="text-xs text-slate-300">
                  Includes installment schedules, modes of payment, and administrative desk rules.
                </p>
              </div>

              <button
                onClick={handleDownloadNotice}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#DFBE7A] text-[#102A43] font-bold text-xs uppercase tracking-wider shadow hover:shadow-lg transition-all flex items-center gap-2 shrink-0"
              >
                <Download className="w-4 h-4 text-[#102A43]" />
                <span>Download Document</span>
              </button>
            </div>
          </div>
        </section>

        {/* Payment Methods & Counter Instructions */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <h3 className="text-xl font-serif-title font-bold text-[#102A43]">
              Fee Payment Instructions
            </h3>

            <div className="space-y-3">
              {[
                "Fees must be deposited at the school administrative fee counter during official working hours (8:00 AM – 2:30 PM, Monday through Saturday).",
                "Official printed receipts with the school seal are issued immediately upon every payment. Parents are advised to preserve receipts for academic records.",
                "Fees may be remitted on a monthly, quarterly, or semi-annual schedule as chosen at the time of admission.",
                "For any queries regarding fee receipts or concessions, parents may contact the school accounts desk directly.",
              ].map((inst, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-[#176B67] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {inst}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-6 text-center">
              <Link
                href="/admissions#enquiry"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
              >
                <span>Submit an Admission Enquiry</span>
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

