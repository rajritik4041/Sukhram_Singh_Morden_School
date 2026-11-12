"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  BookOpen,
  GraduationCap,
  Award,
  Calendar,
  Image as ImageIcon,
  FileText,
  Shield,
  Layers,
  Users,
  Compass,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import SchoolLogo from "./SchoolLogo";
import AdmissionModal from "../common/AdmissionModal";
import { useSchoolData } from "@/lib/store";

export default function Header() {
  const { settings } = useSchoolData();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [openMobileAccordion, setOpenMobileAccordion] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on path change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const navLinks = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About Institution",
      href: "/about",
      megaMenu: [
        {
          title: "About School",
          description: "Institutional background, founding principles, and campus overview.",
          href: "/about",
          icon: BookOpen,
        },
        {
          title: "History & Legacy",
          description: "Our educational journey in Madhupur, Sonbhadra since 2014.",
          href: "/about/history",
          icon: Compass,
        },
        {
          title: "Vision & Mission",
          description: "Core institutional values, philosophy, and strategic goals.",
          href: "/about/vision-mission",
          icon: Sparkles,
        },
        {
          title: "Management & Governance",
          description: "Private unaided recognized governance framework.",
          href: "/about/management",
          icon: Users,
        },
        {
          title: "Chairman's Message",
          description: "Leadership perspective on holistic student development.",
          href: "/about/chairman-message",
          icon: Award,
        },
        {
          title: "Principal's Message",
          description: "Academic direction and pedagogical vision from the head of school.",
          href: "/about/principal-message",
          icon: Shield,
        },
      ],
    },
    {
      label: "Academics",
      href: "/academics",
      megaMenu: [
        {
          title: "Academic Overview",
          description: "Structured syllabus, holistic curriculum, and learning outcomes.",
          href: "/academics",
          icon: GraduationCap,
        },
        {
          title: "Primary Education (Classes 1–5)",
          description: "Foundational literacy, numeracy, creative arts, and environmental study.",
          href: "/academics/primary",
          icon: BookOpen,
        },
        {
          title: "Upper Primary (Classes 6–8)",
          description: "Conceptual mathematics, science laboratory, languages, and social inquiry.",
          href: "/academics/upper-primary",
          icon: Layers,
        },
        {
          title: "Teaching Methodology",
          description: "Activity-based pedagogy, continuous assessment, and individual mentorship.",
          href: "/academics/teaching-methodology",
          icon: Compass,
        },
      ],
    },
    {
      label: "Campus & Facilities",
      href: "/facilities",
      megaMenu: [
        {
          title: "Campus Facilities Overview",
          description: "Explore all infrastructure, learning environments, and amenities.",
          href: "/facilities",
          icon: Layers,
        },
        {
          title: "Learning Classrooms (21)",
          description: "Spacious, well-ventilated, and organized academic instructional rooms.",
          href: "/facilities#classrooms",
          icon: BookOpen,
        },
        {
          title: "School Library",
          description: "Extensive collection of literature, references, and children's periodicals.",
          href: "/facilities#library",
          icon: BookOpen,
        },
        {
          title: "Computer & ICT Lab",
          description: "Digital literacy training, foundational computer science, and safe computing.",
          href: "/facilities#computer-ict",
          icon: Layers,
        },
        {
          title: "Digital Learning & Audio-Visual",
          description: "Digital presentation boards and multimedia instructional modules.",
          href: "/facilities#digital-learning",
          icon: Sparkles,
        },
        {
          title: "Safety, Water & Sanitation",
          description: "Clean potable water, separate hygienic washrooms, and handwashing stations.",
          href: "/facilities#sanitation",
          icon: Shield,
        },
      ],
    },
    {
      label: "Student Life",
      href: "/student-life",
    },
    {
      label: "Admissions",
      href: "/admissions",
      megaMenu: [
        {
          title: "Admissions Overview",
          description: "General admission criteria, session timeline, and guidelines.",
          href: "/admissions",
          icon: GraduationCap,
        },
        {
          title: "Admission Procedure",
          description: "Step-by-step application walkthrough from enquiry to enrollment.",
          href: "/admissions/procedure",
          icon: Compass,
        },
        {
          title: "Fee Structure",
          description: "Official fee schedule guidelines and fee document information.",
          href: "/admissions/fee-structure",
          icon: FileText,
        },
        {
          title: "Online Enquiry Form",
          description: "Direct submission to the admissions coordinator desk.",
          href: "/admissions#enquiry",
          icon: ArrowRight,
        },
      ],
    },
    {
      label: "Information Centre",
      href: "/notices",
      megaMenu: [
        {
          title: "Notices & Announcements",
          description: "Official circulars, holiday notices, and institutional notifications.",
          href: "/notices",
          icon: FileText,
        },
        {
          title: "Events & Calendar",
          description: "Upcoming exhibitions, annual sports day, and cultural programs.",
          href: "/events",
          icon: Calendar,
        },
        {
          title: "Photo Gallery",
          description: "Visual glimpses of campus life, classrooms, and celebrations.",
          href: "/gallery",
          icon: ImageIcon,
        },
        {
          title: "Student Achievements",
          description: "Showcasing student honors in academics, athletics, and debate.",
          href: "/achievements",
          icon: Award,
        },
      ],
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white shadow-sm transition-all duration-200">
        {/* INDEPENDENT SAMPLE / DEMONSTRATION DISCLAIMER STRIP */}
        <aside aria-label="Demonstration Notice" className="bg-[#0b1c2d] text-slate-200 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-6 border-b border-[#C6A15B]/30">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center leading-snug">
            <span className="inline-flex items-center gap-1 font-bold text-[#C6A15B] uppercase tracking-wider text-[9px] sm:text-[10px] bg-[#C6A15B]/15 px-1.5 py-0.5 rounded border border-[#C6A15B]/30 shrink-0">
              <AlertCircle className="w-3 h-3 text-[#C6A15B]" />
              <span>Sample Design</span>
            </span>
            <span className="text-slate-300">
              <strong className="text-white">Note:</strong> This website is an independent sample design created for demonstration purposes only. It is not the official website of Sukhram Singh Modern Public School and has not been approved or endorsed by the school.
            </span>
          </div>
        </aside>

        {/* TOP INSTITUTIONAL BAR */}
        <div className="bg-[#102A43] text-white text-[11px] sm:text-xs py-1.5 px-4 sm:px-8 border-b border-[#C6A15B]/30">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-200">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
                <span>{settings.village || "Madhupur"}, {settings.block || "Robertsganj"}, {settings.district || "Sonbhadra"}</span>
              </span>
              <span className="hidden md:inline-block text-[#C6A15B]">•</span>
              <span className="hidden md:flex items-center gap-1.5 text-slate-300">
                <span className="bg-[#C6A15B]/20 text-[#C6A15B] px-1.5 py-0.5 rounded text-[10px] font-bold">
                  UDISE: {settings.udiseCode}
                </span>
                <span>Est. {settings.establishedYear || 2014}</span>
              </span>
              <span className="hidden lg:inline-block text-[#C6A15B]">•</span>
              <span className="hidden lg:flex items-center gap-1 text-slate-300">
                <Clock className="w-3 h-3 text-[#C6A15B]" />
                <span>{settings.officeHours}</span>
              </span>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <button
                onClick={() => setEnquiryModalOpen(true)}
                className="flex items-center gap-1 text-[#C6A15B] hover:text-[#E0C78F] font-semibold transition-colors underline-offset-4 hover:underline"
              >
                <Sparkles className="w-3 h-3" />
                <span>Admission Enquiry</span>
              </button>
              <span className="text-slate-500">|</span>
              <Link
                href="/admin"
                className="text-slate-300 hover:text-white transition-colors text-[11px] bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        </div>

        {/* MAIN NAVIGATION BAR */}
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-8 transition-all duration-200 ${
            isScrolled ? "py-2.5" : "py-3.5"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* School Crest / Branding */}
            <SchoolLogo size={isScrolled ? "sm" : "md"} />

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1 text-[13px] font-semibold text-[#172B4D]">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                const hasMega = !!link.megaMenu;

                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => hasMega && setActiveDropdown(link.label)}
                    onMouseLeave={() => hasMega && setActiveDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-150 ${
                        isActive
                          ? "text-[#102A43] font-bold border-b-2 border-[#C6A15B] rounded-b-none"
                          : "text-[#102A43]/80 hover:text-[#102A43] hover:bg-slate-50"
                      }`}
                    >
                      <span>{link.label}</span>
                      {hasMega && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                            activeDropdown === link.label ? "rotate-180 text-[#C6A15B]" : ""
                          }`}
                        />
                      )}
                    </Link>

                    {/* Mega Menu Dropdown */}
                    {hasMega && activeDropdown === link.label && (
                      <div className="absolute top-full left-0 w-84 bg-white rounded-xl shadow-2xl border border-slate-150 py-3 px-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="space-y-1">
                          {link.megaMenu?.map((sub) => {
                            const IconComponent = sub.icon;
                            return (
                              <Link
                                key={sub.title}
                                href={sub.href}
                                className="group flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#F7F8FA] transition-colors"
                              >
                                <div className="p-2 rounded-md bg-[#102A43]/5 text-[#102A43] group-hover:bg-[#102A43] group-hover:text-[#C6A15B] transition-colors shrink-0">
                                  <IconComponent className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-[#102A43] group-hover:text-[#176B67] transition-colors">
                                    {sub.title}
                                  </div>
                                  <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                    {sub.description}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Quick Actions & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setEnquiryModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs uppercase font-bold tracking-wider text-white bg-gradient-to-r from-[#102A43] to-[#176B67] hover:from-[#176B67] hover:to-[#102A43] rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border-b-2 border-[#C6A15B]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                <span>Apply / Enquire</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 rounded-lg text-[#102A43] hover:bg-slate-100 transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE ACCORDION DRAWER */}
        {mobileMenuOpen && (
          <div className="xl:hidden fixed inset-x-0 top-[115px] bottom-0 bg-black/50 z-50 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="h-full max-w-sm ml-auto bg-white shadow-2xl flex flex-col justify-between overflow-y-auto">
              <div className="p-4 space-y-2">
                <div className="pb-3 border-b border-slate-200">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                    Navigation
                  </p>
                </div>

                <div className="space-y-1">
                  {navLinks.map((link) => {
                    const hasMega = !!link.megaMenu;
                    const isOpen = openMobileAccordion === link.label;

                    if (!hasMega) {
                      return (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#102A43] hover:bg-slate-100"
                        >
                          {link.label}
                        </Link>
                      );
                    }

                    return (
                      <div key={link.label} className="border-b border-slate-100 pb-1">
                        <button
                          onClick={() => setOpenMobileAccordion(isOpen ? null : link.label)}
                          className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-slate-50 rounded-lg text-left"
                        >
                          <span>{link.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 transition-transform ${
                              isOpen ? "rotate-180 text-[#C6A15B]" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-lg my-1">
                            {link.megaMenu?.map((sub) => (
                              <Link
                                key={sub.title}
                                href={sub.href}
                                className="block py-2 px-2 text-xs font-medium text-slate-700 hover:text-[#102A43] hover:bg-white rounded transition-colors"
                              >
                                {sub.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Drawer Bottom Information */}
              <div className="p-4 bg-[#F7F8FA] border-t border-slate-200 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setEnquiryModalOpen(true);
                  }}
                  className="w-full py-2.5 px-4 text-xs uppercase font-bold tracking-wider text-white bg-[#102A43] hover:bg-[#1A3E61] rounded-lg shadow flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Online Admission Enquiry</span>
                </button>
                <div className="text-[11px] text-slate-500 space-y-1">
                  <p className="font-semibold text-slate-700">
                    Sukhram Singh Modern Public School
                  </p>
                  <p>Madhupur, Bat Bantara, Robertsganj, Sonbhadra, UP</p>
                  <p>UDISE: 09700319517 | Est. 2014</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Admission Enquiry Modal */}
      <AdmissionModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
      />
    </>
  );
}

