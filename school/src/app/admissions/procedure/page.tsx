import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Compass, CheckCircle2, FileText, ArrowRight, Sparkles, Calendar, Clock, ShieldCheck } from "lucide-react";

export default function AdmissionProcedurePage() {
  const steps = [
    {
      step: "01",
      title: "Initial Enquiry & Prospectus Collection",
      timing: "February – April",
      description:
        "Parents can submit an online enquiry via our website or visit the school office in Madhupur to learn about class availability, age eligibility, and institutional philosophies.",
      actionText: "Submit Online Enquiry",
      actionHref: "/admissions#enquiry",
    },
    {
      step: "02",
      title: "Application Submission & Document Attestation",
      timing: "Within 7 Days of Enquiry",
      description:
        "Submit the completed Admission Application Form along with essential documents: Student Birth Certificate, Aadhar Card copies, previous school report card (for Classes 2–8), and passport photographs.",
      actionText: "View Required Documents",
      actionHref: "/admissions#documents",
    },
    {
      step: "03",
      title: "Friendly Interaction & Academic Orientation",
      timing: "Scheduled by School Office",
      description:
        "A supportive, informal interaction with the student and parents. The goal is to gauge the child's reading fluency and foundational understanding in order to provide optimal classroom placement.",
      actionText: "Learn About Curriculum",
      actionHref: "/academics",
    },
    {
      step: "04",
      title: "Formal Enrollment & Fee Receipt",
      timing: "Upon Admission Confirmation",
      description:
        "Upon review and selection, parents complete the admission formalities at the administrative counter and receive an official fee receipt and student admission registration number.",
      actionText: "Review Fee Guidelines",
      actionHref: "/admissions/fee-structure",
    },
    {
      step: "05",
      title: "Orientation, Books & Class Schedule",
      timing: "Prior to Academic Commencement",
      description:
        "Parents receive the prescribed booklist, school uniform guidelines, weekly timetable, and school calendar in readiness for the first day of session.",
      actionText: "Contact Administrative Office",
      actionHref: "/contact",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Admission Procedure"
          subtitle="A clear, transparent step-by-step roadmap from initial enquiry to final enrollment for Classes 1 to 8."
          badge="Enrollment Guide"
          breadcrumbs={[
            { label: "Admissions", href: "/admissions" },
            { label: "Admission Procedure" },
          ]}
        />

        {/* Introduction */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Transparent Process
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                5 Simple Steps to Enroll Your Ward
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We strive to make the admission experience warm, straightforward, and supportive for families. Our administrative staff is on hand throughout the working week to address questions and guide parents through every phase of enrollment.
            </p>
          </div>
        </section>

        {/* Step-by-Step Timeline */}
        <section className="py-16 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
            {steps.map((item, index) => (
              <div
                key={item.step}
                className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#102A43] text-[#C6A15B] font-serif-title font-bold text-xl flex items-center justify-center shrink-0 shadow">
                      {item.step}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#176B67] bg-[#176B67]/10 px-2.5 py-0.5 rounded">
                          {item.timing}
                        </span>
                      </div>
                      <h3 className="text-xl font-serif-title font-bold text-[#102A43]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="sm:self-center shrink-0 pt-2 sm:pt-0">
                    <Link
                      href={item.actionHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] bg-[#F7F8FA] hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
                    >
                      <span>{item.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Office Hours Strip */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-base font-serif-title font-bold text-[#102A43]">
                Need help or have questions regarding documents?
              </h4>
              <p className="text-xs text-slate-500">
                Visit the Admissions Office: Mon–Sat, 8:00 AM – 2:30 PM in Madhupur, Robertsganj.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg bg-[#102A43] hover:bg-[#1A3E61] text-white font-semibold text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              Contact Office
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

