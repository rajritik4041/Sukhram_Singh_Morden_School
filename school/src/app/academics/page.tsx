import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import {
  GraduationCap,
  BookOpen,
  Layers,
  Compass,
  ArrowRight,
  CheckCircle2,
  FileCheck,
  Calendar,
} from "lucide-react";
import { academicDivisions } from "@/lib/data";

export default function AcademicsOverviewPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Academic Overview"
          subtitle="A comprehensive curriculum for Classes 1 to 8 designed to develop literacy, numeracy, scientific inquiry, and strong moral character."
          badge="Curriculum & Instruction"
          breadcrumbs={[{ label: "Academics" }]}
        />

        {/* Introduction */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Academic Philosophy
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                Structured Elementary Learning (Classes 1–8)
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              At Sukhram Singh Modern Public School, education is calibrated to the developmental needs of elementary school learners. Our program spans two clearly defined phases: <strong>Primary Education (Classes 1–5)</strong> and <strong>Upper Primary Education (Classes 6–8)</strong>, taught in a recognized co-educational setting under UDISE Code <strong>09700319517</strong>.
            </p>

            <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 flex items-start gap-3">
              <FileCheck className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800">
                  Affiliation & Curricular Benchmark Note:
                </p>
                <p>
                  Curriculum and textbooks strictly follow state-approved foundational and upper primary academic guidelines. Specific subject allotments and assessment schedules are communicated to parents at the beginning of each academic session.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Academic Divisions Cards */}
        <section className="py-16 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Instructional Stages
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#102A43]">
                Active Divisions in Our School
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {academicDivisions.map((div) => (
                <div
                  key={div.id}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div className="relative h-48">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={div.image}
                      alt={div.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-[#102A43] text-[#C6A15B] text-xs font-bold px-3 py-1 rounded-full">
                      {div.classes}
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase font-bold text-[#176B67] tracking-wider">
                        {div.subtitle}
                      </p>
                      <h4 className="text-lg font-serif-title font-bold text-[#102A43] mt-1">
                        {div.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {div.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <Link
                        href={div.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
                      >
                        <span>Explore Division</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Assessment System & Continuous Evaluation */}
        <section id="assessment" className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Continuous Evaluation
              </span>
              <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                Comprehensive Assessment & Feedback System
              </h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Our assessment framework is developmental rather than punitive. We evaluate understanding through continuous formative observations, periodic unit tests, and comprehensive summative evaluations at term ends.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                  Formative Reviews
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Daily classroom observations, reading checks, homework reviews, and practical assignments.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                  Periodic Unit Tests
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Regular subject-specific evaluations to identify learning gaps and provide remedial support.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                  Summative Exams
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Bi-annual assessments with formal progress reports shared during Parent-Teacher Meetings.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-[#102A43] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-4">
            <h3 className="text-xl font-serif-title font-bold text-white">
              Questions regarding curriculum or class enrollments?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our academic office is available Monday through Saturday from 8:00 AM to 2:30 PM.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <Link
                href="/admissions"
                className="px-6 py-2.5 rounded-lg bg-[#C6A15B] text-[#102A43] font-bold text-xs uppercase tracking-wider hover:bg-[#DFBE7A] transition-colors"
              >
                Admission Criteria
              </Link>
              <Link
                href="/contact"
                className="px-6 py-2.5 rounded-lg bg-white/10 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/20 transition-colors"
              >
                Contact School
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

