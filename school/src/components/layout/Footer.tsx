"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  ShieldCheck,
  Award,
  ChevronRight,
  ExternalLink,
  BookOpen,
  GraduationCap,
  Sparkles,
  Phone,
  Mail,
  AlertCircle,
} from "lucide-react";
import SchoolLogo from "./SchoolLogo";
import { useSchoolData } from "@/lib/store";

export default function Footer() {
  const { settings, stats } = useSchoolData();

  return (
    <footer className="bg-[#102A43] text-white border-t-4 border-[#C6A15B]">
      {/* Top Gold Accent Band */}
      <div className="bg-gradient-to-r from-[#C6A15B] via-[#E3CA8C] to-[#9F7E3C] py-2 px-4 text-[#102A43] text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#102A43]" />
            <span>
              Official Government UDISE Registered School Code: <strong className="font-bold tracking-wider">{settings.udiseCode || "09700319517"}</strong>
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Recognized Educational Institution</span>
            <span>•</span>
            <span>Classes 1 to 8 (Co-educational)</span>
            <span>•</span>
            <span>Established {stats.established || 2014}</span>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: School Identity & Overview (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <SchoolLogo variant="dark" size="md" />

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2">
              {settings.schoolName || "Sukhram Singh Modern Public School"}, established in {stats.established || 2014} in Madhupur, Robertsganj, Sonbhadra, is dedicated to nurturing academic excellence, disciplined character, and creative curiosity for children in Classes 1 through 8.
            </p>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <span>
                  {settings.address || "Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh – 231216"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <span>Office Hours: {settings.officeHours || "Mon–Sat, 8:00 AM – 2:30 PM"}</span>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="https://maps.google.com/?q=Sukhram+Singh+Modern+Public+School+Madhupur+Robertsganj+Sonbhadra"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#C6A15B] hover:text-[#E3CA8C] font-semibold transition-colors group"
              >
                <span>View Campus on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Column 2: About & Academics (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#C6A15B] pb-1 border-b border-white/10">
              Academics & Institution
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/about" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>About Our Institution</span>
                </Link>
              </li>
              <li>
                <Link href="/about/history" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>History & Journey (2014)</span>
                </Link>
              </li>
              <li>
                <Link href="/about/vision-mission" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Vision, Mission & Values</span>
                </Link>
              </li>
              <li>
                <Link href="/academics/primary" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Primary Education (Classes 1–5)</span>
                </Link>
              </li>
              <li>
                <Link href="/academics/upper-primary" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Upper Primary (Classes 6–8)</span>
                </Link>
              </li>
              <li>
                <Link href="/academics/teaching-methodology" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Teaching Methodology</span>
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Campus Facilities (21 Classrooms)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Admissions & Student Life (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#C6A15B] pb-1 border-b border-white/10">
              Admissions
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/admissions" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Admission Overview</span>
                </Link>
              </li>
              <li>
                <Link href="/admissions/procedure" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Admission Procedure</span>
                </Link>
              </li>
              <li>
                <Link href="/admissions/fee-structure" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Fee Structure Info</span>
                </Link>
              </li>
              <li>
                <Link href="/student-life" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Student Life & Sports</span>
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Student Achievements</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Photo Gallery</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Information & Leadership (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#C6A15B] pb-1 border-b border-white/10">
              Institutional Desk
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/about/chairman-message" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Chairman's Message</span>
                </Link>
              </li>
              <li>
                <Link href="/about/principal-message" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Principal's Message</span>
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Latest Notices & Circulars</span>
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>School Events Calendar</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Contact & Visit School</span>
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>School Administration Login</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Directory Notice & Provisional Status Card */}
        <div className="mt-12 p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
          <p className="font-semibold text-[#C6A15B] mb-1">
            Official Public Records Notice:
          </p>
          <p className="text-[11px] leading-relaxed text-slate-300">
            {settings.schoolName || "Sukhram Singh Modern Public School"} is an established educational institution in Madhupur, Robertsganj block, Sonbhadra district, Uttar Pradesh (UDISE Code: {settings.udiseCode || "09700319517"}, Est. {stats.established || 2014}, Classes 1–8). Statistical records shown on this site ({stats.students} enrolled students, {stats.teachers} teaching staff, {stats.classrooms} classrooms) are derived from official educational directories and can be updated through the administration portal.
          </p>
        </div>

        {/* Independent Sample & Demonstration Disclaimer Card */}
        <div className="mt-4 p-4 rounded-xl bg-[#0b1c2d] border border-[#C6A15B]/30 text-xs text-slate-300">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-[#C6A15B] uppercase tracking-wider text-[11px]">
                Independent Sample Design Disclaimer
              </p>
              <p className="text-xs text-slate-200 leading-relaxed">
                <strong>Note:</strong> This website is an independent sample design created for demonstration purposes only. It is not the official website of Sukhram Singh Modern Public School and has not been approved or endorsed by the school.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Sukhram Singh Modern Public School (Independent Demonstration Design). All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[11px]">
            <Link href="/about" className="hover:text-white transition-colors">
              About Institution
            </Link>
            <Link href="/admissions" className="hover:text-white transition-colors">
              Admissions Policy
            </Link>
            <Link href="/notices" className="hover:text-white transition-colors">
              Public Notices
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Desk
            </Link>
            <Link href="/admin" className="text-[#C6A15B] hover:text-[#E3CA8C] transition-colors">
              Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

