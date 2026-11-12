"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Lightbox from "@/components/common/Lightbox";
import NoticeModal from "@/components/common/NoticeModal";
import AdmissionModal from "@/components/common/AdmissionModal";
import {
  academicDivisions,
  facilitiesData,
  whyChooseUs,
  achievementsData,
  leadershipMembers,
} from "@/lib/data";
import { useSchoolData } from "@/lib/store";
import { Notice, GalleryItem } from "@/types";
import {
  ArrowRight,
  Sparkles,
  Calendar,
  Clock,
  BookOpen,
  GraduationCap,
  Award,
  Users,
  Compass,
  Laptop,
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Download,
  Eye,
  MapPin,
  HelpCircle,
  ExternalLink,
  Layers,
  Activity,
  Monitor,
  Library,
  Tv,
} from "lucide-react";

export default function HomePage() {
  const { notices, events, gallery, stats, facilities, achievements, leadership } = useSchoolData();

  // Modals state
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  // Gallery state
  const [galleryFilter, setGalleryFilter] = useState<string>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Notices filter
  const [noticeCategory, setNoticeCategory] = useState<string>("All");

  const filteredNotices = notices.filter(
    (n) => n.published && (noticeCategory === "All" || n.category === noticeCategory)
  );

  const filteredGallery = gallery.filter(
    (item) => galleryFilter === "All" || item.category === galleryFilter
  );

  const openNotice = (notice: Notice) => {
    setSelectedNotice(notice);
    setNoticeModalOpen(true);
  };

  const openLightboxAt = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const chairman = leadership.find((m) => m.id === "chairman") || leadership[0];
  const principal = leadership.find((m) => m.id === "principal") || leadership[1];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* ========================================================================= */}
        {/* SECTION 1 — HERO                                                          */}
        {/* ========================================================================= */}
        <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center bg-[#102A43] text-white overflow-hidden border-b-4 border-[#C6A15B]">
          {/* Background photograph with editorial multi-layered gradient */}
          <div
            className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-25 scale-105 transition-transform duration-1000"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1920&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] via-[#102A43]/95 to-[#176B67]/70" />
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#C6A15B 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-20 lg:py-24 w-full">
            <div className="max-w-3xl space-y-6">
              {/* Institution Seal & Affiliation Strip */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C6A15B]/40 text-xs text-slate-200">
                <span className="w-2 h-2 rounded-full bg-[#C6A15B] animate-pulse" />
                <span className="font-semibold text-white">UDISE: 09700319517</span>
                <span className="text-[#C6A15B]">•</span>
                <span>Established 2014</span>
                <span className="text-[#C6A15B]">•</span>
                <span className="text-slate-300">Madhupur, Robertsganj</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-title font-bold text-white tracking-tight leading-[1.12]">
                Excellence in Education.{" "}
                <span className="text-[#C6A15B] italic block sm:inline">
                  Excellence in Life.
                </span>
              </h1>

              {/* Gold Accent Line */}
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-24 bg-[#C6A15B] rounded-full" />
                <div className="h-1.5 w-6 bg-[#C6A15B]/50 rounded-full" />
                <div className="h-1.5 w-3 bg-[#C6A15B]/25 rounded-full" />
              </div>

              {/* Subheading */}
              <p className="text-base sm:text-lg lg:text-xl text-slate-200 font-light leading-relaxed max-w-2xl">
                Welcome to Sukhram Singh Modern Public School, Madhupur — nurturing knowledge, character, and confidence for a brighter tomorrow through structured academic excellence and holistic student development.
              </p>

              {/* Hero CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  onClick={() => setEnquiryModalOpen(true)}
                  className="px-6 py-3.5 bg-gradient-to-r from-[#C6A15B] to-[#DFBE7A] hover:from-[#DFBE7A] hover:to-[#C6A15B] text-[#102A43] font-bold text-sm uppercase tracking-wider rounded-lg shadow-xl hover:shadow-2xl transition-all duration-200 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#102A43]" />
                  <span>Admission Enquiry 2025–26</span>
                </button>

                <Link
                  href="/about"
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-lg backdrop-blur-sm border border-white/20 transition-all duration-200 flex items-center gap-2"
                >
                  <span>Explore Our Institution</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Institutional Information Strip below Hero */}
          <div className="absolute bottom-0 inset-x-0 bg-black/40 backdrop-blur-md border-t border-white/10 py-3 px-4 sm:px-8 text-xs text-slate-300">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C6A15B]" />
                  <span>Co-educational Institution</span>
                </span>
                <span className="hidden sm:inline text-slate-500">|</span>
                <span>Active Grades: <strong>Classes 1 to 8</strong></span>
                <span className="hidden md:inline text-slate-500">|</span>
                <span className="hidden md:inline">Management: <strong>Private Unaided (Recognized)</strong></span>
              </div>
              <div className="flex items-center gap-2 text-[#C6A15B] font-medium text-[11px]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Bat Bantara, Robertsganj, Sonbhadra – 231216</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2 — INSTITUTIONAL INTRODUCTION                                    */}
        {/* ========================================================================= */}
        <section className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Photo composition */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80"
                    alt="Sukhram Singh Modern Public School Campus"
                    className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs uppercase font-bold tracking-widest text-[#C6A15B]">
                      Founded 2014
                    </p>
                    <p className="text-sm font-semibold">
                      Madhupur, Bat Bantara, Robertsganj, Sonbhadra
                    </p>
                  </div>
                </div>

                {/* Floating Gold Experience Badge */}
                <div className="absolute -bottom-6 -right-4 sm:right-6 bg-gradient-to-br from-[#102A43] to-[#176B67] text-white p-5 rounded-2xl shadow-2xl border-2 border-[#C6A15B] max-w-[200px]">
                  <div className="text-3xl font-serif-title font-bold text-[#C6A15B]">
                    10+
                  </div>
                  <div className="text-xs font-semibold leading-tight mt-1">
                    Years of Academic Dedication in Sonbhadra
                  </div>
                </div>
              </div>

              {/* Editorial Text Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#176B67]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                    <span>Institutional Heritage & Philosophy</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43] leading-tight">
                    An Institution Committed to Learning and Growth
                  </h2>
                </div>

                <p className="text-base text-slate-600 leading-relaxed">
                  Established in 2014, <strong className="text-[#102A43]">Sukhram Singh Modern Public School</strong> is a premier recognized co-educational institution located in Madhupur, Robertsganj, Sonbhadra. Founded with a vision to make quality foundational education accessible, our school has continually cultivated an environment of academic discipline, moral rectitude, and student-focused development.
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  We believe that education must transcend the memorization of facts. Our academic curriculum bridges foundational literacy and numeracy in the primary grades (Classes 1–5) with analytical inquiry, science investigations, and conceptual mastery in upper primary schooling (Classes 6–8).
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F7F8FA] border border-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-[#176B67] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#102A43]">Recognized Standards</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        UDISE 09700319517 compliant with structured educational guidelines.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F7F8FA] border border-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-[#176B67] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#102A43]">Holistic Mentorship</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Dedicated team of 21 teachers fostering character and confidence.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#102A43] hover:bg-[#1A3E61] text-white font-semibold text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>Read Full Institutional Overview</span>
                    <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3 — INSTITUTIONAL STATISTICS                                      */}
        {/* ========================================================================= */}
        <section className="py-16 bg-[#102A43] text-white border-y border-[#C6A15B]/30 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#C6A15B 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                Key Academic Indicators
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-white">
                Institutional Statistics at a Glance
              </h2>
              <p className="text-xs text-slate-300">
                Official directory-listed provisional figures • Managed via administrative portal
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6">
              {/* Stat 1 */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C6A15B]/50 transition-all text-center group">
                <div className="text-3xl sm:text-4xl font-serif-title font-bold text-[#C6A15B] group-hover:scale-105 transition-transform">
                  {stats.established}
                </div>
                <div className="text-xs uppercase font-bold text-slate-200 mt-2 tracking-wider">
                  Established
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Foundation Year</p>
              </div>

              {/* Stat 2 */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C6A15B]/50 transition-all text-center group">
                <div className="text-3xl sm:text-4xl font-serif-title font-bold text-[#C6A15B] group-hover:scale-105 transition-transform">
                  {stats.students}
                </div>
                <div className="text-xs uppercase font-bold text-slate-200 mt-2 tracking-wider">
                  Enrolled Students
                </div>
                <p className="text-[11px] text-amber-300/80 mt-1">
                  {stats.isVerified ? "Verified Record" : "Pending Verification*"}
                </p>
              </div>

              {/* Stat 3 */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C6A15B]/50 transition-all text-center group">
                <div className="text-3xl sm:text-4xl font-serif-title font-bold text-[#C6A15B] group-hover:scale-105 transition-transform">
                  {stats.teachers}
                </div>
                <div className="text-xs uppercase font-bold text-slate-200 mt-2 tracking-wider">
                  Teaching Faculty
                </div>
                <p className="text-[11px] text-amber-300/80 mt-1">
                  {stats.isVerified ? "Verified Record" : "Pending Verification*"}
                </p>
              </div>

              {/* Stat 4 */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C6A15B]/50 transition-all text-center group">
                <div className="text-3xl sm:text-4xl font-serif-title font-bold text-[#C6A15B] group-hover:scale-105 transition-transform">
                  {stats.classrooms}
                </div>
                <div className="text-xs uppercase font-bold text-slate-200 mt-2 tracking-wider">
                  Classrooms
                </div>
                <p className="text-[11px] text-amber-300/80 mt-1">
                  {stats.isVerified ? "Verified Record" : "Pending Verification*"}
                </p>
              </div>

              {/* Stat 5 */}
              <div className="col-span-2 md:col-span-1 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C6A15B]/50 transition-all text-center group">
                <div className="text-3xl sm:text-4xl font-serif-title font-bold text-[#C6A15B] group-hover:scale-105 transition-transform">
                  1 – 8
                </div>
                <div className="text-xs uppercase font-bold text-slate-200 mt-2 tracking-wider">
                  Active Classes
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Primary & Upper Primary</p>
              </div>
            </div>

            {/* Verification Notice Banner */}
            <div className="mt-8 p-3 rounded-xl bg-white/5 border border-[#C6A15B]/30 max-w-3xl mx-auto flex items-center justify-center gap-2 text-center text-xs text-slate-300">
              <span className="text-amber-400 font-bold">* Notice:</span>
              <span>
                These metrics represent directory-listed figures from official public registries and are marked pending annual verification by school management prior to administrative publication.
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 4 — ABOUT OUR INSTITUTION (Split Screen)                          */}
        {/* ========================================================================= */}
        <section className="py-20 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Background & Objectives */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                    About Our Institution
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43] leading-tight">
                    Nurturing Young Minds with Purpose, Intellect, and Character
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Located in the vibrant region of Madhupur, Bat Bantara in Robertsganj (Sonbhadra, UP), Sukhram Singh Modern Public School has emerged as a respected beacon of learning. As a private unaided recognized school, the institution provides co-educational instruction structured to prepare students for higher academic pathways.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center shrink-0 mt-0.5">
                      <BookOpen className="w-4 h-4 text-[#C6A15B]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#102A43]">Educational Objectives</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        To cultivate fluent linguistic literacy (Hindi & English), deep computational numeracy, scientific inquiry, and social responsibility in every enrolled child.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#102A43]/5 text-[#102A43] flex items-center justify-center shrink-0 mt-0.5">
                      <Compass className="w-4 h-4 text-[#176B67]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#102A43]">Academic Philosophy</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Combining disciplined classical study with progressive activity-based learning to stimulate intellectual curiosity and build lifelong self-discipline.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/about/history"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#176B67] transition-colors"
                  >
                    <span>View 2014–Present Timeline</span>
                    <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
                  </Link>
                  <span className="text-slate-300">•</span>
                  <Link
                    href="/about/vision-mission"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#176B67] transition-colors"
                  >
                    <span>Our Core Values</span>
                    <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Imagery Split */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80"
                      alt="Student Learning"
                      className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 rounded-xl bg-[#102A43] text-white">
                    <p className="text-xs font-bold text-[#C6A15B] uppercase">Curriculum</p>
                    <p className="text-xs text-slate-200 mt-1">
                      Classes 1–8 aligned with state academic benchmarks.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-8">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 text-[#102A43] shadow-sm">
                    <p className="text-xs font-bold text-[#176B67] uppercase">Campus</p>
                    <p className="text-xs text-slate-600 mt-1">
                      21 dedicated learning classrooms and library facility.
                    </p>
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80"
                      alt="Classroom Education"
                      className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 5 — VISION AND MISSION                                            */}
        {/* ========================================================================= */}
        <section className="py-20 bg-gradient-to-br from-[#102A43] via-[#0E2338] to-[#176B67] text-white relative overflow-hidden">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                Institutional Foundation
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-white">
                Our Vision & Mission
              </h2>
              <p className="text-xs text-slate-300">
                Proposed institutional statements • Subject to approval by school management
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Vision Card */}
              <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-[#C6A15B]/40 hover:border-[#C6A15B] transition-all space-y-4 relative group">
                <div className="w-12 h-12 rounded-xl bg-[#C6A15B]/20 text-[#C6A15B] flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif-title font-bold text-white">
                  Institutional Vision
                </h3>
                <blockquote className="text-base sm:text-lg text-slate-100 font-light italic leading-relaxed border-l-2 border-[#C6A15B] pl-4">
                  “To inspire young minds to become confident, responsible and knowledgeable individuals.”
                </blockquote>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We envision an educational sanctuary in Sonbhadra where every student discovers their latent gifts, embraces moral integrity, and emerges ready to contribute meaningfully to Indian society.
                </p>
              </div>

              {/* Mission Card */}
              <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-[#C6A15B]/40 hover:border-[#C6A15B] transition-all space-y-4 relative group">
                <div className="w-12 h-12 rounded-xl bg-[#176B67]/40 text-[#C6A15B] flex items-center justify-center">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif-title font-bold text-white">
                  Institutional Mission
                </h3>
                <blockquote className="text-base sm:text-lg text-slate-100 font-light italic leading-relaxed border-l-2 border-[#C6A15B] pl-4">
                  “To provide a supportive learning environment that encourages academic development, creativity, discipline and strong values.”
                </blockquote>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our daily mission is carried out through structured instruction, experienced faculty mentorship, continuous student assessment, and an unwavering commitment to child welfare.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 6 — ACADEMIC DIVISIONS (Only Primary, Upper Primary, Development) */}
        {/* ========================================================================= */}
        <section className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                  Academic Structure
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43]">
                  Active Academic Divisions
                </h2>
                <p className="text-sm text-slate-600">
                  Focused instructional stages designed specifically for Classes 1 to 8 in accordance with recognized educational criteria.
                </p>
              </div>

              <Link
                href="/academics"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#176B67] transition-colors"
              >
                <span>Academic Overview</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {academicDivisions.map((division) => (
                <div
                  key={division.id}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group"
                >
                  {/* Card Image */}
                  <div className="relative h-52 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={division.image}
                      alt={division.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-[#102A43]/90 backdrop-blur-sm text-[#C6A15B] px-3 py-1 rounded-full text-xs font-bold">
                      {division.classes}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs uppercase font-bold tracking-wider text-[#176B67]">
                        {division.subtitle}
                      </p>
                      <h3 className="text-xl font-serif-title font-bold text-[#102A43] mt-1 group-hover:text-[#176B67] transition-colors">
                        {division.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {division.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {division.highlights.slice(0, 3).map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <Link
                        href={division.href}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] group-hover:text-[#C6A15B] transition-colors"
                      >
                        <span>Explore Curriculum</span>
                        <ChevronRight className="w-4 h-4 text-[#C6A15B]" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 7 — WHY CHOOSE OUR INSTITUTION (6 Feature Cards)                  */}
        {/* ========================================================================= */}
        <section className="py-20 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Institutional Pillars
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43]">
                Why Families Entrust Us with Their Children
              </h2>
              <p className="text-sm text-slate-600">
                Grounding academic rigor in genuine values, structured discipline, and progressive learning environments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChooseUs.map((feature, idx) => {
                const icons = [
                  HeartHandshake,
                  GraduationCap,
                  Users,
                  Laptop,
                  Award,
                  Compass,
                ];
                const IconComp = icons[idx % icons.length];

                return (
                  <div
                    key={feature.title}
                    className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 space-y-3 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#102A43]/5 text-[#102A43] group-hover:bg-[#102A43] group-hover:text-[#C6A15B] flex items-center justify-center transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-[#102A43] group-hover:text-[#176B67] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 8 — CAMPUS AND FACILITIES                                         */}
        {/* ========================================================================= */}
        <section className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                  Infrastructure & Amenities
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43]">
                  Campus and Learning Facilities
                </h2>
                <p className="text-sm text-slate-600">
                  Comprehensive amenities supporting health, modern computer literacy, and focused classroom environments.
                </p>
              </div>

              <Link
                href="/facilities"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#176B67] transition-colors"
              >
                <span>View All Facilities</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {facilities.map((facility) => (
                <div
                  key={facility.id}
                  className="rounded-2xl bg-[#F7F8FA] border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="relative h-48 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#102A43]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
                      {facility.category}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-base font-bold text-[#102A43] group-hover:text-[#176B67] transition-colors">
                      {facility.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {facility.tagline}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={`/facilities#${facility.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A43] hover:text-[#C6A15B] transition-colors"
                      >
                        <span>Learn Details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 9 & 10 — LEADERSHIP: PRINCIPAL & CHAIRMAN'S MESSAGES               */}
        {/* ========================================================================= */}
        <section className="py-20 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Institutional Governance
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43]">
                Leadership & Academic Governance
              </h2>
              <p className="text-xs text-slate-500">
                Official leadership desks • Content subject to formal authorization by school administration
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Chairman's Desk */}
              <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C6A15B] shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={chairman.image}
                        alt="Office of the Chairman"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#176B67]">
                        School Management Desk
                      </span>
                      <h3 className="text-lg font-serif-title font-bold text-[#102A43]">
                        {chairman.name}
                      </h3>
                      <p className="text-xs text-slate-500">{chairman.designation}</p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed border-l-2 border-[#C6A15B] pl-4">
                    “{chairman.messagePreview}”
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Under the guidance of the school management committee, our focus remains on strengthening foundational infrastructure, ensuring continuous teacher training, and creating a safe, inspiring environment for students in Madhupur and Robertsganj.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    Official Governance Desk
                  </span>
                  <Link
                    href="/about/chairman-message"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
                  >
                    <span>Read Chairman's Message</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Principal's Desk */}
              <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C6A15B] shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={principal.image}
                        alt="Office of the Principal"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#176B67]">
                        Academic Leadership Desk
                      </span>
                      <h3 className="text-lg font-serif-title font-bold text-[#102A43]">
                        {principal.name}
                      </h3>
                      <p className="text-xs text-slate-500">{principal.designation}</p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed border-l-2 border-[#C6A15B] pl-4">
                    “{principal.messagePreview}”
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Our teaching faculty prioritizes every learner's cognitive growth and moral discipline. We look forward to working closely with parents to instill academic diligence and lifelong curiosity.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    Academic Direction Desk
                  </span>
                  <Link
                    href="/about/principal-message"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
                  >
                    <span>Read Principal's Message</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 11 — STUDENT LIFE                                                 */}
        {/* ========================================================================= */}
        <section className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                  Beyond the Classroom
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43]">
                  Student Life & Co-Curricular Vibrancy
                </h2>
                <p className="text-sm text-slate-600">
                  Fostering teamwork, sportsmanship, artistic creativity, and cultural heritage across all school divisions.
                </p>
              </div>

              <Link
                href="/student-life"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#176B67] transition-colors"
              >
                <span>Explore Student Life</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Sports & Athletics",
                  desc: "Morning drills, track races, Kho-Kho, and annual athletics meet.",
                  image:
                    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
                },
                {
                  title: "Cultural Programmes",
                  desc: "Patriotic national day celebrations, folk dance, and music assemblies.",
                  image:
                    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
                },
                {
                  title: "Arts & Creativity",
                  desc: "Drawing, painting, handcraft exhibitions, and creative workshops.",
                  image:
                    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
                },
                {
                  title: "Debates & Quizzes",
                  desc: "Inter-house science quizzes, recitation, and speech competitions.",
                  image:
                    "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=600&q=80",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl overflow-hidden bg-[#F7F8FA] border border-slate-200 shadow-sm hover:shadow-lg transition-all group"
                >
                  <div className="h-44 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="text-sm font-bold text-[#102A43] group-hover:text-[#176B67] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 12 — NOTICE AND ANNOUNCEMENT CENTRE                               */}
        {/* ========================================================================= */}
        <section className="py-20 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                  Official Bulletin
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43]">
                  Notice & Announcement Centre
                </h2>
                <p className="text-sm text-slate-600">
                  Stay updated with official school circulars, assessment timetables, admission alerts, and holiday notifications.
                </p>
              </div>

              {/* Category Filter Buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                {["All", "Admission", "Academic", "Event", "Circular"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setNoticeCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      noticeCategory === cat
                        ? "bg-[#102A43] text-white shadow-sm"
                        : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNotices.slice(0, 6).map((notice) => (
                <div
                  key={notice.id}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#102A43]/5 text-[#102A43]">
                        {notice.category}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#C6A15B]" />
                        <span>{notice.date}</span>
                      </span>
                    </div>

                    <h3 className="text-base font-serif-title font-bold text-[#102A43] leading-snug line-clamp-2">
                      {notice.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {notice.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => openNotice(notice)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102A43] hover:text-[#C6A15B] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Read Full Notice</span>
                    </button>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {notice.id.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/notices"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102A43] hover:bg-[#1A3E61] text-white font-semibold text-xs uppercase tracking-wider shadow-sm transition-colors"
              >
                <span>View All Notices & Circulars</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 13 — GALLERY                                                      */}
        {/* ========================================================================= */}
        <section className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                  Campus Life in Pictures
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43]">
                  Institutional Photo Gallery
                </h2>
                <p className="text-sm text-slate-600">
                  A glimpse into our classrooms, student activities, sports events, and cultural celebrations.
                </p>
              </div>

              {/* Gallery Filters */}
              <div className="flex flex-wrap items-center gap-1.5">
                {["All", "Campus", "Classrooms", "Sports", "Student Activities"].map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => setGalleryFilter(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        galleryFilter === cat
                          ? "bg-[#102A43] text-white shadow-sm"
                          : "bg-[#F7F8FA] text-slate-700 hover:bg-slate-200 border border-slate-200"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Masonry-Style Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredGallery.slice(0, 8).map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => openLightboxAt(index)}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 h-64 bg-slate-100"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43] via-[#102A43]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C6A15B]">
                      {item.category}
                    </span>
                    <h4 className="text-sm font-bold text-white leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-300 mt-1 line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102A43] hover:bg-[#1A3E61] text-white font-semibold text-xs uppercase tracking-wider shadow-sm transition-colors"
              >
                <span>View Full Masonry Gallery</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 14 — ACHIEVEMENTS                                                 */}
        {/* ========================================================================= */}
        <section className="py-20 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Honors & Accolades
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#102A43]">
                Student & Institutional Achievements
              </h2>
              <p className="text-sm text-slate-600">
                Celebrating dedication, competitive spirit, and commendable performance across academics, athletics, and cultural forums.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#C6A15B]/20 text-[#102A43]">
                        {item.badgeText}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-base font-serif-title font-bold text-[#102A43] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-2 text-[10px] uppercase font-bold tracking-wider text-[#176B67]">
                    Category: {item.category}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/achievements"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#176B67] transition-colors"
              >
                <span>Read Detailed Achievement Records</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 15 — ADMISSION CTA                                                */}
        {/* ========================================================================= */}
        <section className="py-20 bg-gradient-to-r from-[#102A43] via-[#0D2338] to-[#176B67] text-white relative overflow-hidden border-t-4 border-[#C6A15B]">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#C6A15B 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#C6A15B] text-[#102A43]">
              Admissions Open 2025–26 • Classes 1 to 8
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-title font-bold text-white tracking-tight leading-tight">
              Your Child&apos;s Journey Towards a Brighter Future Begins Here.
            </h2>

            <p className="text-base sm:text-lg text-slate-200 font-light max-w-2xl mx-auto leading-relaxed">
              Discover an environment that encourages learning, confidence and personal growth in Madhupur, Robertsganj, Sonbhadra.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setEnquiryModalOpen(true)}
                className="px-8 py-4 bg-gradient-to-r from-[#C6A15B] to-[#DFBE7A] hover:from-[#DFBE7A] hover:to-[#C6A15B] text-[#102A43] font-bold text-sm uppercase tracking-wider rounded-lg shadow-xl hover:shadow-2xl transition-all duration-200 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#102A43]" />
                <span>Enquire About Admission</span>
              </button>

              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-lg backdrop-blur-sm border border-white/20 transition-all duration-200"
              >
                Contact Our School Office
              </Link>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
              <span>UDISE Code: <strong>09700319517</strong></span>
              <span>•</span>
              <span>Established 2014</span>
              <span>•</span>
              <span>Madhupur, Bat Bantara, Robertsganj</span>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* Interactive Lightbox */}
      <Lightbox
        items={filteredGallery}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />

      {/* Notice Detail Modal */}
      <NoticeModal
        notice={selectedNotice}
        isOpen={noticeModalOpen}
        onClose={() => setNoticeModalOpen(false)}
      />

      {/* Admission Enquiry Modal */}
      <AdmissionModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
      />
    </div>
  );
}
