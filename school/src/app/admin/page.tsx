"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSchoolData } from "@/lib/store";
import {
  Notice,
  SchoolEvent,
  GalleryItem,
  Achievement,
  Facility,
  LeadershipMember,
  AdmissionEnquiry,
  SchoolStats,
  SiteSettings,
} from "@/types";
import ImageUploadField from "@/components/common/ImageUploadField";
import {
  LayoutDashboard,
  Bell,
  Calendar,
  Image as ImageIcon,
  Users,
  GraduationCap,
  Building,
  Settings,
  ShieldCheck,
  FileText,
  LogOut,
  Plus,
  Trash2,
  Edit,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Filter,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Sparkles,
  Download,
  Lock,
  UserCheck,
  Save,
  Menu,
  X,
  Trophy,
  Award,
  Layers,
  MapPin,
  HelpCircle,
} from "lucide-react";

export default function AdminPortalPage() {
  const {
    notices,
    events,
    gallery,
    achievements,
    facilities,
    leadership,
    stats,
    enquiries,
    settings,
    addNotice,
    updateNotice,
    deleteNotice,
    addEvent,
    updateEvent,
    deleteEvent,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    addAchievement,
    updateAchievement,
    deleteAchievement,
    updateFacility,
    updateLeadershipMember,
    updateStats,
    updateSettings,
    updateEnquiryStatus,
    deleteEnquiry,
  } = useSchoolData();

  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("admin@ssmps.edu.in");
  const [loginPassword, setLoginPassword] = useState("admin123");
  const [loginError, setLoginError] = useState("");

  // Navigation module state
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "enquiries"
    | "events"
    | "gallery"
    | "notices"
    | "achievements"
    | "leadership"
    | "facilities"
    | "stats"
    | "settings"
  >("overview");

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => setFeedbackMessage(""), 4000);
  };

  // ---------------------------------------------------------------------------
  // 1. EVENT FORM STATE
  // ---------------------------------------------------------------------------
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventForm, setEventForm] = useState<{
    title: string;
    date: string;
    time: string;
    location: string;
    category: SchoolEvent["category"];
    description: string;
    image: string;
    isUpcoming: boolean;
  }>({
    title: "",
    date: "",
    time: "09:00 AM – 01:00 PM",
    location: "School Main Campus",
    category: "Academic",
    description: "",
    image:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80",
    isUpcoming: true,
  });

  const handleOpenNewEvent = () => {
    setEditingEventId(null);
    setEventForm({
      title: "",
      date: "",
      time: "09:00 AM – 01:00 PM",
      location: "School Main Campus",
      category: "Academic",
      description: "",
      image:
        "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80",
      isUpcoming: true,
    });
    setIsEventModalOpen(true);
  };

  const handleOpenEditEvent = (ev: SchoolEvent) => {
    setEditingEventId(ev.id);
    setEventForm({
      title: ev.title,
      date: ev.date,
      time: ev.time || "09:00 AM – 01:00 PM",
      location: ev.location,
      category: ev.category,
      description: ev.description,
      image: ev.image,
      isUpcoming: ev.isUpcoming,
    });
    setIsEventModalOpen(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title.trim()) return;

    if (editingEventId) {
      updateEvent(editingEventId, eventForm);
      showFeedback("Event updated successfully with new details and image.");
    } else {
      addEvent(eventForm);
      showFeedback("New school event published successfully.");
    }
    setIsEventModalOpen(false);
  };

  // ---------------------------------------------------------------------------
  // 2. GALLERY & ACTIVITY FORM STATE
  // ---------------------------------------------------------------------------
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState<{
    title: string;
    category: GalleryItem["category"];
    imageUrl: string;
    caption: string;
    date: string;
  }>({
    title: "",
    category: "Student Activities",
    imageUrl:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
    caption: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleOpenNewGallery = () => {
    setEditingGalleryId(null);
    setGalleryForm({
      title: "",
      category: "Student Activities",
      imageUrl:
        "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
      caption: "",
      date: new Date().toISOString().split("T")[0],
    });
    setIsGalleryModalOpen(true);
  };

  const handleOpenEditGallery = (item: GalleryItem) => {
    setEditingGalleryId(item.id);
    setGalleryForm({
      title: item.title,
      category: item.category,
      imageUrl: item.imageUrl,
      caption: item.caption,
      date: item.date,
    });
    setIsGalleryModalOpen(true);
  };

  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title.trim() || !galleryForm.imageUrl.trim()) return;

    if (editingGalleryId) {
      updateGalleryItem(editingGalleryId, galleryForm);
      showFeedback("Activity / Gallery item updated successfully.");
    } else {
      addGalleryItem(galleryForm);
      showFeedback("New Activity / Gallery photograph added to archive.");
    }
    setIsGalleryModalOpen(false);
  };

  // ---------------------------------------------------------------------------
  // 3. NOTICE FORM STATE
  // ---------------------------------------------------------------------------
  const [isNoticeModalOpen, setIsNoticeModalOpen] = useState(false);
  const [editingNoticeId, setEditingNoticeId] = useState<string | null>(null);
  const [noticeForm, setNoticeForm] = useState<{
    title: string;
    category: Notice["category"];
    summary: string;
    content: string;
    pdfUrl?: string;
    isImportant: boolean;
    published: boolean;
  }>({
    title: "",
    category: "Academic",
    summary: "",
    content: "",
    pdfUrl: "#",
    isImportant: false,
    published: true,
  });

  const handleOpenNewNotice = () => {
    setEditingNoticeId(null);
    setNoticeForm({
      title: "",
      category: "Academic",
      summary: "",
      content: "",
      pdfUrl: "#",
      isImportant: false,
      published: true,
    });
    setIsNoticeModalOpen(true);
  };

  const handleOpenEditNotice = (n: Notice) => {
    setEditingNoticeId(n.id);
    setNoticeForm({
      title: n.title,
      category: n.category,
      summary: n.summary,
      content: n.content,
      pdfUrl: n.pdfUrl || "#",
      isImportant: !!n.isImportant,
      published: n.published,
    });
    setIsNoticeModalOpen(true);
  };

  const handleSaveNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeForm.title.trim()) return;

    if (editingNoticeId) {
      updateNotice(editingNoticeId, noticeForm);
      showFeedback("Notice updated successfully.");
    } else {
      addNotice({
        ...noticeForm,
        date: new Date().toISOString().split("T")[0],
      });
      showFeedback("New notice published successfully.");
    }
    setIsNoticeModalOpen(false);
  };

  // ---------------------------------------------------------------------------
  // 4. ACHIEVEMENTS FORM STATE
  // ---------------------------------------------------------------------------
  const [isAchievementModalOpen, setIsAchievementModalOpen] = useState(false);
  const [editingAchievementId, setEditingAchievementId] = useState<string | null>(null);
  const [achievementForm, setAchievementForm] = useState<{
    title: string;
    category: Achievement["category"];
    year: string;
    badgeText: string;
    description: string;
  }>({
    title: "",
    category: "Academic",
    year: "2025",
    badgeText: "Merit Award",
    description: "",
  });

  const handleOpenNewAchievement = () => {
    setEditingAchievementId(null);
    setAchievementForm({
      title: "",
      category: "Academic",
      year: "2025",
      badgeText: "Merit Award",
      description: "",
    });
    setIsAchievementModalOpen(true);
  };

  const handleOpenEditAchievement = (ach: Achievement) => {
    setEditingAchievementId(ach.id);
    setAchievementForm({
      title: ach.title,
      category: ach.category,
      year: ach.year,
      badgeText: ach.badgeText,
      description: ach.description,
    });
    setIsAchievementModalOpen(true);
  };

  const handleSaveAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achievementForm.title.trim()) return;

    if (editingAchievementId) {
      updateAchievement(editingAchievementId, achievementForm);
      showFeedback("Achievement updated successfully.");
    } else {
      addAchievement(achievementForm);
      showFeedback("New achievement record saved.");
    }
    setIsAchievementModalOpen(false);
  };

  // ---------------------------------------------------------------------------
  // 5. LEADERSHIP (CHAIRMAN & PRINCIPAL)
  // ---------------------------------------------------------------------------
  const [editingLeader, setEditingLeader] = useState<LeadershipMember | null>(null);
  const handleOpenEditLeader = (leader: LeadershipMember) => {
    setEditingLeader({ ...leader });
  };
  const handleSaveLeader = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLeader) return;
    updateLeadershipMember(editingLeader.id, editingLeader);
    setEditingLeader(null);
    showFeedback(`${editingLeader.name} profile and photo updated.`);
  };

  // ---------------------------------------------------------------------------
  // 6. FACILITIES EDIT
  // ---------------------------------------------------------------------------
  const [editingFacility, setEditingFacility] = useState<Facility | null>(null);
  const handleOpenEditFacility = (fac: Facility) => {
    setEditingFacility({ ...fac, features: [...fac.features] });
  };
  const handleSaveFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFacility) return;
    updateFacility(editingFacility.id, editingFacility);
    setEditingFacility(null);
    showFeedback(`${editingFacility.title} infrastructure details saved.`);
  };

  // ---------------------------------------------------------------------------
  // 7. STATS & SETTINGS EDIT
  // ---------------------------------------------------------------------------
  const [editableStats, setEditableStats] = useState<SchoolStats>(stats);
  const [editableSettings, setEditableSettings] = useState<SiteSettings>(settings);

  const handleSaveStats = (e: React.FormEvent) => {
    e.preventDefault();
    updateStats(editableStats);
    showFeedback("School statistics successfully saved & published.");
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(editableSettings);
    showFeedback("Site contact, address, and marquee banner updated.");
  };

  // Search & Filters
  const [enquirySearch, setEnquirySearch] = useState("");
  const [enquiryFilter, setEnquiryFilter] = useState("All");

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesFilter = enquiryFilter === "All" || e.status === enquiryFilter;
    const matchesSearch =
      e.parentName.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.studentName.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.mobileNumber.includes(enquirySearch);
    return matchesFilter && matchesSearch;
  });

  // ---------------------------------------------------------------------------
  // LOGIN SCREEN
  // ---------------------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#102A43] flex items-center justify-center p-4 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#C6A15B 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 text-[#172B4D]">
          <div className="bg-[#102A43] p-8 text-white text-center border-b-4 border-[#C6A15B]">
            <div className="w-14 h-14 rounded-2xl bg-[#C6A15B]/20 text-[#C6A15B] flex items-center justify-center mx-auto mb-3 border border-[#C6A15B]/40">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-serif-title font-bold text-white">
              Institutional Admin Portal
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Sukhram Singh Modern Public School, Madhupur
            </p>
            <div className="mt-2 inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/10 text-[#C6A15B]">
              Sample Portal • Classes 1–8
            </div>
          </div>

          <div className="p-8 space-y-4">
            {loginError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsAuthenticated(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Administrator Email / Username
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Access Password
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Authorized access only • Demo password: <code className="font-mono">admin123</code>
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-[#102A43] to-[#1A3E61] hover:from-[#176B67] hover:to-[#102A43] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4 text-[#C6A15B]" />
                <span>Secure Administrative Login</span>
              </button>
            </form>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 leading-snug">
              <strong>Note:</strong> This website is an independent sample design created for demonstration purposes only. It is not the official website of Sukhram Singh Modern Public School and has not been approved or endorsed by the school.
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <Link href="/" className="hover:text-[#102A43] transition-colors">
                ← Return to Public Website
              </Link>
              <span className="text-[11px] font-mono">PORTAL V2.5</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // AUTHENTICATED DASHBOARD
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col md:flex-row text-[#172B4D]">
      {/* ------------------------------------------------------------------- */}
      {/* SIDEBAR                                                             */}
      {/* ------------------------------------------------------------------- */}
      <aside
        className={`fixed md:sticky top-0 z-40 h-screen w-64 bg-[#102A43] text-white flex flex-col justify-between p-4 border-r border-[#C6A15B]/20 transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C6A15B] animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C6A15B]">
                  Admin Dashboard
                </span>
              </div>
              <h2 className="text-sm font-serif-title font-bold text-white mt-0.5">
                Sukhram Singh MPS
              </h2>
              <p className="text-[10px] text-slate-400">Classes 1–8 • Estd. 2014</p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-1 text-xs font-semibold max-h-[calc(100vh-210px)] overflow-y-auto pr-1">
            {[
              { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
              { id: "events", label: "Events & Calendar", icon: Calendar, badge: events.length },
              { id: "gallery", label: "Activities & Gallery", icon: ImageIcon, badge: gallery.length },
              { id: "notices", label: "Notices & Circulars", icon: Bell, badge: notices.length },
              { id: "enquiries", label: "Admission Enquiries", icon: Users, badge: enquiries.length },
              { id: "achievements", label: "Student Achievements", icon: Trophy, badge: achievements.length },
              { id: "leadership", label: "Chairman & Principal", icon: Award },
              { id: "facilities", label: "Campus Facilities", icon: Building, badge: facilities.length },
              { id: "stats", label: "School Statistics", icon: TrendingUp },
              { id: "settings", label: "Website Settings", icon: Settings },
            ].map((tab) => {
              const IconT = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as typeof activeTab);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all ${
                    isActive
                      ? "bg-[#C6A15B] text-[#102A43] font-bold shadow-md"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <IconT className="w-4 h-4 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0 ${
                        isActive ? "bg-[#102A43] text-white" : "bg-white/10 text-[#C6A15B]"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-3 border-t border-white/10 text-xs">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <span>Live Public Site</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A15B]" />
          </Link>

          <button
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-red-300 hover:text-red-100 hover:bg-red-500/20 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ------------------------------------------------------------------- */}
      {/* MAIN CONTENT                                                        */}
      {/* ------------------------------------------------------------------- */}
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-base sm:text-lg font-serif-title font-bold text-[#102A43] capitalize">
              {activeTab === "overview" && "Executive Dashboard Overview"}
              {activeTab === "events" && "Events & Calendar Manager"}
              {activeTab === "gallery" && "Activities & Photo Gallery"}
              {activeTab === "notices" && "Notice & Circular Bulletin"}
              {activeTab === "enquiries" && "Admission Enquiry Records"}
              {activeTab === "achievements" && "Student Achievements & Honors"}
              {activeTab === "leadership" && "Leadership Profiles & Messages"}
              {activeTab === "facilities" && "Campus Facilities & Amenities"}
              {activeTab === "stats" && "Directory Statistics Configuration"}
              {activeTab === "settings" && "Website Settings & Contact"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 hidden sm:inline">Admin Mode</span>
            <Link
              href="/"
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#102A43] transition-colors"
            >
              View Site
            </Link>
          </div>
        </header>

        {feedbackMessage && (
          <div className="mx-6 mt-4 p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs flex items-center gap-2 animate-in fade-in duration-200">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-medium">{feedbackMessage}</span>
          </div>
        )}

        <main className="p-6 sm:p-8 space-y-8 flex-1">
          {/* =============================================================== */}
          {/* 1. OVERVIEW                                                     */}
          {/* =============================================================== */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                  <div className="text-xs font-semibold text-slate-500 uppercase">
                    Total Events
                  </div>
                  <div className="text-2xl font-serif-title font-bold text-[#102A43]">
                    {events.length}
                  </div>
                  <button
                    onClick={() => setActiveTab("events")}
                    className="text-[11px] text-[#176B67] hover:underline block pt-1"
                  >
                    Manage Events →
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                  <div className="text-xs font-semibold text-slate-500 uppercase">
                    Gallery Photos
                  </div>
                  <div className="text-2xl font-serif-title font-bold text-[#102A43]">
                    {gallery.length}
                  </div>
                  <button
                    onClick={() => setActiveTab("gallery")}
                    className="text-[11px] text-[#176B67] hover:underline block pt-1"
                  >
                    Manage Gallery →
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                  <div className="text-xs font-semibold text-slate-500 uppercase">
                    Notices Live
                  </div>
                  <div className="text-2xl font-serif-title font-bold text-[#102A43]">
                    {notices.length}
                  </div>
                  <button
                    onClick={() => setActiveTab("notices")}
                    className="text-[11px] text-[#176B67] hover:underline block pt-1"
                  >
                    Manage Notices →
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                  <div className="text-xs font-semibold text-slate-500 uppercase">
                    Enquiries
                  </div>
                  <div className="text-2xl font-serif-title font-bold text-[#102A43]">
                    {enquiries.length}
                  </div>
                  <button
                    onClick={() => setActiveTab("enquiries")}
                    className="text-[11px] text-[#176B67] hover:underline block pt-1"
                  >
                    View Enquiries →
                  </button>
                </div>
              </div>

              {/* Quick Jump Grid */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-sm font-serif-title font-bold text-[#102A43]">
                  All Administrative Modules Ready for Live Updates
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { tab: "events", title: "Add/Edit Events (with Image URL)", desc: "Sports Day, Science Exhibition, Calendar" },
                    { tab: "gallery", title: "Add/Edit Activities (with Image URL)", desc: "Classroom photos, celebrations, sports" },
                    { tab: "leadership", title: "Update Chairman & Principal", desc: "Change messages, designation, photos" },
                    { tab: "facilities", title: "Update Facilities (Classrooms/Labs)", desc: "Descriptions, features, facility images" },
                    { tab: "achievements", title: "Update Student Honors", desc: "Academic, athletic & cultural trophies" },
                    { tab: "notices", title: "Post Circulars & Notices", desc: "PDF downloads, dates, high priority alerts" },
                  ].map((item) => (
                    <button
                      key={item.tab}
                      onClick={() => setActiveTab(item.tab as typeof activeTab)}
                      className="p-4 rounded-xl bg-[#F7F8FA] hover:bg-[#102A43] hover:text-white border border-slate-200 transition-all text-left group"
                    >
                      <h4 className="font-bold text-xs group-hover:text-[#C6A15B]">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 group-hover:text-slate-300 mt-1">
                        {item.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 2. EVENTS & CALENDAR (WITH IMAGE URL / UPLOAD & EDIT)            */}
          {/* =============================================================== */}
          {activeTab === "events" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-serif-title font-bold text-[#102A43]">
                    School Events & Calendar ({events.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add upcoming school events with date, time, location, description, and high-res event image.
                  </p>
                </div>
                <button
                  onClick={handleOpenNewEvent}
                  className="px-4 py-2 rounded-xl bg-[#102A43] hover:bg-[#1A3E61] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow"
                >
                  <Plus className="w-4 h-4 text-[#C6A15B]" />
                  <span>Add New Event</span>
                </button>
              </div>

              {/* Event Modal / Form */}
              {isEventModalOpen && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#C6A15B] shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h4 className="text-sm font-serif-title font-bold text-[#102A43]">
                      {editingEventId ? "Edit School Event" : "Create New School Event"}
                    </h4>
                    <button
                      onClick={() => setIsEventModalOpen(false)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveEvent} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Event Title <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Annual Sports Meet 2025"
                          value={eventForm.title}
                          onChange={(e) =>
                            setEventForm({ ...eventForm, title: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#C6A15B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Category
                        </label>
                        <select
                          value={eventForm.category}
                          onChange={(e) =>
                            setEventForm({
                              ...eventForm,
                              category: e.target.value as SchoolEvent["category"],
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#C6A15B]"
                        >
                          <option value="Academic">Academic</option>
                          <option value="Sports">Sports</option>
                          <option value="Cultural">Cultural</option>
                          <option value="Celebration">Celebration</option>
                          <option value="Meeting">Meeting</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. March 25, 2025"
                          value={eventForm.date}
                          onChange={(e) =>
                            setEventForm({ ...eventForm, date: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#C6A15B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Time (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="09:00 AM – 01:00 PM"
                          value={eventForm.time}
                          onChange={(e) =>
                            setEventForm({ ...eventForm, time: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#C6A15B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Location / Venue
                        </label>
                        <input
                          type="text"
                          value={eventForm.location}
                          onChange={(e) =>
                            setEventForm({ ...eventForm, location: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#C6A15B]"
                        />
                      </div>
                    </div>

                    {/* Image URL / Upload Component */}
                    <ImageUploadField
                      label="Event Banner Photograph (Image URL / Device Upload)"
                      value={eventForm.image}
                      onChange={(url) => setEventForm({ ...eventForm, image: url })}
                      required={true}
                      helpText="Paste any image web link, choose a local photo from device, or select one of the educational presets below."
                    />

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Event Description
                      </label>
                      <textarea
                        rows={2}
                        value={eventForm.description}
                        onChange={(e) =>
                          setEventForm({ ...eventForm, description: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg resize-none"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="isUpcoming"
                        checked={eventForm.isUpcoming}
                        onChange={(e) =>
                          setEventForm({ ...eventForm, isUpcoming: e.target.checked })
                        }
                        className="rounded text-[#C6A15B]"
                      />
                      <label htmlFor="isUpcoming" className="text-xs text-slate-700 cursor-pointer">
                        Mark as Upcoming Event (Uncheck if past event highlight)
                      </label>
                    </div>

                    <div className="pt-2 flex justify-end gap-3 border-t">
                      <button
                        type="button"
                        onClick={() => setIsEventModalOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-lg bg-[#102A43] hover:bg-[#1A3E61] text-white font-bold text-xs uppercase tracking-wider shadow"
                      >
                        {editingEventId ? "Save Event Changes" : "Publish Event"}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Event Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={ev.image}
                          alt={ev.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5 bg-[#102A43]/90 text-[#C6A15B] text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                          {ev.category}
                        </div>
                        <div className="absolute top-2.5 right-2.5 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded">
                          {ev.isUpcoming ? "Upcoming" : "Past"}
                        </div>
                      </div>

                      <div className="p-4 space-y-1.5">
                        <div className="text-[11px] font-semibold text-[#176B67] flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{ev.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-[#102A43] line-clamp-1">
                          {ev.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {ev.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between text-xs mt-2">
                      <span className="text-[10px] text-slate-400 font-mono truncate max-w-[130px]">
                        {ev.location}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenEditEvent(ev)}
                          className="p-1.5 text-[#102A43] hover:bg-slate-100 rounded"
                          title="Edit Event & Image"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteEvent(ev.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded"
                          title="Delete Event"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 3. ACTIVITIES & PHOTO GALLERY (WITH IMAGE URL / UPLOAD)          */}
          {/* =============================================================== */}
          {activeTab === "gallery" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-serif-title font-bold text-[#102A43]">
                    Activities & Photo Gallery Archive ({gallery.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add new student activity photos, classroom sessions, sports, and cultural presentations.
                  </p>
                </div>
                <button
                  onClick={handleOpenNewGallery}
                  className="px-4 py-2 rounded-xl bg-[#102A43] hover:bg-[#1A3E61] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow"
                >
                  <Plus className="w-4 h-4 text-[#C6A15B]" />
                  <span>Add Activity / Photo</span>
                </button>
              </div>

              {/* Gallery Modal / Form */}
              {isGalleryModalOpen && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#C6A15B] shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h4 className="text-sm font-serif-title font-bold text-[#102A43]">
                      {editingGalleryId ? "Edit Activity / Photo" : "Add Activity Photo to Gallery"}
                    </h4>
                    <button
                      onClick={() => setIsGalleryModalOpen(false)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveGallery} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Activity / Photo Title <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Science Model Demonstration"
                          value={galleryForm.title}
                          onChange={(e) =>
                            setGalleryForm({ ...galleryForm, title: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#C6A15B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Category
                        </label>
                        <select
                          value={galleryForm.category}
                          onChange={(e) =>
                            setGalleryForm({
                              ...galleryForm,
                              category: e.target.value as GalleryItem["category"],
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#C6A15B]"
                        >
                          <option value="Campus">Campus</option>
                          <option value="Classrooms">Classrooms</option>
                          <option value="Faculty">Faculty</option>
                          <option value="Sports">Sports</option>
                          <option value="Cultural Activities">Cultural Activities</option>
                          <option value="Events">Events</option>
                          <option value="Student Activities">Student Activities</option>
                        </select>
                      </div>
                    </div>

                    {/* Image URL / Upload Field */}
                    <ImageUploadField
                      label="Photograph (Image URL or Upload from device)"
                      value={galleryForm.imageUrl}
                      onChange={(url) => setGalleryForm({ ...galleryForm, imageUrl: url })}
                      required={true}
                      helpText="Provide photo link, upload your image file, or choose an educational preset."
                    />

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Caption / Description
                      </label>
                      <input
                        type="text"
                        placeholder="Brief explanation displayed in gallery lightbox"
                        value={galleryForm.caption}
                        onChange={(e) =>
                          setGalleryForm({ ...galleryForm, caption: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#C6A15B]"
                      />
                    </div>

                    <div className="pt-2 flex justify-end gap-3 border-t">
                      <button
                        type="button"
                        onClick={() => setIsGalleryModalOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-lg bg-[#102A43] hover:bg-[#1A3E61] text-white font-bold text-xs uppercase tracking-wider shadow"
                      >
                        {editingGalleryId ? "Save Changes" : "Add to Gallery"}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Gallery Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between group"
                  >
                    <div className="relative h-40 overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-2 left-2 bg-[#102A43]/90 text-[#C6A15B] text-[9px] font-bold px-1.5 py-0.5 rounded">
                        {item.category}
                      </div>
                    </div>

                    <div className="p-3 space-y-1">
                      <h4 className="text-xs font-bold text-[#102A43] truncate">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-slate-500 line-clamp-1">
                        {item.caption}
                      </p>
                    </div>

                    <div className="p-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-[10px] text-slate-400 font-mono">
                        {item.date}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEditGallery(item)}
                          className="p-1 text-[#102A43] hover:bg-slate-100 rounded"
                          title="Edit"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => deleteGalleryItem(item.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 4. NOTICES & CIRCULARS                                           */}
          {/* =============================================================== */}
          {activeTab === "notices" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-serif-title font-bold text-[#102A43]">
                    Notices & Circulars ({notices.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Publish or update exam timetables, holiday announcements, and admission circulars.
                  </p>
                </div>
                <button
                  onClick={handleOpenNewNotice}
                  className="px-4 py-2 rounded-xl bg-[#102A43] hover:bg-[#1A3E61] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow"
                >
                  <Plus className="w-4 h-4 text-[#C6A15B]" />
                  <span>Publish New Notice</span>
                </button>
              </div>

              {/* Notice Modal */}
              {isNoticeModalOpen && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#C6A15B] shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h4 className="text-sm font-serif-title font-bold text-[#102A43]">
                      {editingNoticeId ? "Edit Notice" : "Draft New Notice"}
                    </h4>
                    <button
                      onClick={() => setIsNoticeModalOpen(false)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveNotice} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Notice Title <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={noticeForm.title}
                          onChange={(e) =>
                            setNoticeForm({ ...noticeForm, title: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Category
                        </label>
                        <select
                          value={noticeForm.category}
                          onChange={(e) =>
                            setNoticeForm({
                              ...noticeForm,
                              category: e.target.value as Notice["category"],
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        >
                          <option value="Academic">Academic</option>
                          <option value="Admission">Admission</option>
                          <option value="Circular">Circular</option>
                          <option value="Holiday">Holiday</option>
                          <option value="Event">Event</option>
                          <option value="Celebration">Celebration</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Summary
                      </label>
                      <input
                        type="text"
                        value={noticeForm.summary}
                        onChange={(e) =>
                          setNoticeForm({ ...noticeForm, summary: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Detailed Notice Body
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={noticeForm.content}
                        onChange={(e) =>
                          setNoticeForm({ ...noticeForm, content: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg resize-none"
                      />
                    </div>

                    <div className="flex items-center gap-6 pt-1">
                      <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={noticeForm.isImportant}
                          onChange={(e) =>
                            setNoticeForm({
                              ...noticeForm,
                              isImportant: e.target.checked,
                            })
                          }
                          className="rounded text-[#C6A15B]"
                        />
                        <span>High Priority Alert</span>
                      </label>

                      <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={noticeForm.published}
                          onChange={(e) =>
                            setNoticeForm({
                              ...noticeForm,
                              published: e.target.checked,
                            })
                          }
                          className="rounded text-[#C6A15B]"
                        />
                        <span>Published (Live)</span>
                      </label>
                    </div>

                    <div className="pt-2 flex justify-end gap-3 border-t">
                      <button
                        type="button"
                        onClick={() => setIsNoticeModalOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-lg bg-[#102A43] text-white font-bold text-xs uppercase tracking-wider"
                      >
                        {editingNoticeId ? "Save Notice" : "Publish Notice"}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#102A43] text-white uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Title</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {notices.map((n) => (
                      <tr key={n.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4 font-bold text-[#102A43]">
                          <div>{n.title}</div>
                          <div className="text-[11px] text-slate-400 font-normal truncate max-w-md">
                            {n.summary}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#176B67]">
                          {n.category}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">{n.date}</td>
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() =>
                              updateNotice(n.id, { published: !n.published })
                            }
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              n.published
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-200 text-slate-700"
                            }`}
                          >
                            {n.published ? "Live" : "Draft"}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenEditNotice(n)}
                              className="p-1 text-[#102A43] hover:bg-slate-100 rounded"
                              title="Edit"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deleteNotice(n.id)}
                              className="p-1 text-red-500 hover:bg-red-50 rounded"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 5. ACHIEVEMENTS                                                 */}
          {/* =============================================================== */}
          {activeTab === "achievements" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-serif-title font-bold text-[#102A43]">
                    Student Achievements & Honors ({achievements.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Academic distinctions, sports meet laurels, essay contests, and eco-campus commendations.
                  </p>
                </div>
                <button
                  onClick={handleOpenNewAchievement}
                  className="px-4 py-2 rounded-xl bg-[#102A43] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow"
                >
                  <Plus className="w-4 h-4 text-[#C6A15B]" />
                  <span>Add Achievement</span>
                </button>
              </div>

              {isAchievementModalOpen && (
                <div className="p-6 rounded-3xl bg-white border-2 border-[#C6A15B] shadow-xl space-y-4">
                  <h4 className="text-sm font-bold text-[#102A43]">
                    {editingAchievementId ? "Edit Achievement" : "Add Achievement Record"}
                  </h4>
                  <form onSubmit={handleSaveAchievement} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Honor / Achievement Title <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={achievementForm.title}
                          onChange={(e) =>
                            setAchievementForm({ ...achievementForm, title: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Badge Label
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Sports Laurels"
                          value={achievementForm.badgeText}
                          onChange={(e) =>
                            setAchievementForm({ ...achievementForm, badgeText: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Category
                        </label>
                        <select
                          value={achievementForm.category}
                          onChange={(e) =>
                            setAchievementForm({
                              ...achievementForm,
                              category: e.target.value as Achievement["category"],
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        >
                          <option value="Academic">Academic</option>
                          <option value="Sports">Sports</option>
                          <option value="Cultural">Cultural</option>
                          <option value="Recognition">Recognition</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Year
                        </label>
                        <input
                          type="text"
                          value={achievementForm.year}
                          onChange={(e) =>
                            setAchievementForm({ ...achievementForm, year: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Description / Citation
                      </label>
                      <textarea
                        rows={2}
                        value={achievementForm.description}
                        onChange={(e) =>
                          setAchievementForm({ ...achievementForm, description: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg resize-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end gap-3 border-t">
                      <button
                        type="button"
                        onClick={() => setIsAchievementModalOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-lg bg-[#102A43] text-white font-bold text-xs uppercase tracking-wider"
                      >
                        Save Achievement
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#C6A15B]/20 text-[#102A43]">
                          {ach.badgeText}
                        </span>
                        <span className="text-xs text-slate-400 font-bold">{ach.year}</span>
                      </div>
                      <h4 className="font-bold text-[#102A43] text-sm">{ach.title}</h4>
                      <p className="text-xs text-slate-600">{ach.description}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleOpenEditAchievement(ach)}
                        className="p-1.5 text-[#102A43] hover:bg-slate-100 rounded"
                        title="Edit"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteAchievement(ach.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 6. LEADERSHIP (CHAIRMAN & PRINCIPAL WITH PHOTO URL / UPLOAD)    */}
          {/* =============================================================== */}
          {activeTab === "leadership" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-serif-title font-bold text-[#102A43]">
                  School Leadership Profiles & Messages
                </h3>
                <p className="text-xs text-slate-500">
                  Update Chairman and Principal names, designations, approved messages, and portrait photographs.
                </p>
              </div>

              {/* Edit Modal */}
              {editingLeader && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#C6A15B] shadow-xl space-y-4 max-w-3xl">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h4 className="text-sm font-serif-title font-bold text-[#102A43]">
                      Edit {editingLeader.name} Profile
                    </h4>
                    <button
                      onClick={() => setEditingLeader(null)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveLeader} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Name / Title <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={editingLeader.name}
                          onChange={(e) =>
                            setEditingLeader({ ...editingLeader, name: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Designation
                        </label>
                        <input
                          type="text"
                          value={editingLeader.designation}
                          onChange={(e) =>
                            setEditingLeader({
                              ...editingLeader,
                              designation: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                    </div>

                    {/* Image URL / Upload for Leader Portrait */}
                    <ImageUploadField
                      label="Leader Portrait Photograph (Image URL / Device Upload)"
                      value={editingLeader.image}
                      onChange={(url) => setEditingLeader({ ...editingLeader, image: url })}
                      required={true}
                    />

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Short Preview Message (Used on Homepage)
                      </label>
                      <textarea
                        rows={2}
                        value={editingLeader.messagePreview}
                        onChange={(e) =>
                          setEditingLeader({
                            ...editingLeader,
                            messagePreview: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Leadership Address / Message
                      </label>
                      <textarea
                        rows={5}
                        value={editingLeader.fullMessage}
                        onChange={(e) =>
                          setEditingLeader({
                            ...editingLeader,
                            fullMessage: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg resize-none font-sans"
                      />
                    </div>

                    <div className="pt-2 flex justify-end gap-3 border-t">
                      <button
                        type="button"
                        onClick={() => setEditingLeader(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-lg bg-[#102A43] text-white font-bold text-xs uppercase tracking-wider"
                      >
                        Save Profile
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Leadership Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {leadership.map((leader) => (
                  <div
                    key={leader.id}
                    className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C6A15B] shrink-0 bg-slate-100">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={leader.image}
                            alt={leader.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="text-base font-serif-title font-bold text-[#102A43]">
                            {leader.name}
                          </h4>
                          <p className="text-xs text-slate-500">{leader.designation}</p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 italic border-l-2 border-[#C6A15B] pl-3">
                        “{leader.messagePreview}”
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">
                        {leader.id === "chairman" ? "Governance Desk" : "Academic Desk"}
                      </span>
                      <button
                        onClick={() => handleOpenEditLeader(leader)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#102A43] hover:bg-[#1A3E61] text-white text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Edit className="w-3.5 h-3.5 text-[#C6A15B]" />
                        <span>Edit Profile & Photo</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 7. FACILITIES (WITH IMAGE URL / UPLOAD)                          */}
          {/* =============================================================== */}
          {activeTab === "facilities" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-serif-title font-bold text-[#102A43]">
                  Campus Infrastructure & Facilities ({facilities.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Update classroom descriptions, library collections, computer lab setups, and facility photographs.
                </p>
              </div>

              {editingFacility && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#C6A15B] shadow-xl space-y-4 max-w-3xl">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h4 className="text-sm font-serif-title font-bold text-[#102A43]">
                      Edit {editingFacility.title}
                    </h4>
                    <button
                      onClick={() => setEditingFacility(null)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveFacility} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Facility Name
                        </label>
                        <input
                          type="text"
                          required
                          value={editingFacility.title}
                          onChange={(e) =>
                            setEditingFacility({
                              ...editingFacility,
                              title: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Category
                        </label>
                        <input
                          type="text"
                          value={editingFacility.category}
                          onChange={(e) =>
                            setEditingFacility({
                              ...editingFacility,
                              category: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                      </div>
                    </div>

                    {/* Image URL / Upload for Facility */}
                    <ImageUploadField
                      label="Facility Photograph (Image URL / Device Upload)"
                      value={editingFacility.image}
                      onChange={(url) =>
                        setEditingFacility({ ...editingFacility, image: url })
                      }
                      required={true}
                    />

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Tagline / Catchphrase
                      </label>
                      <input
                        type="text"
                        value={editingFacility.tagline}
                        onChange={(e) =>
                          setEditingFacility({
                            ...editingFacility,
                            tagline: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Detailed Description
                      </label>
                      <textarea
                        rows={3}
                        value={editingFacility.description}
                        onChange={(e) =>
                          setEditingFacility({
                            ...editingFacility,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg resize-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end gap-3 border-t">
                      <button
                        type="button"
                        onClick={() => setEditingFacility(null)}
                        className="px-4 py-2 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-lg bg-[#102A43] text-white font-bold text-xs uppercase tracking-wider"
                      >
                        Save Facility
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {facilities.map((fac) => (
                  <div
                    key={fac.id}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={fac.image}
                          alt={fac.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5 bg-[#102A43]/90 text-[#C6A15B] text-[10px] font-bold px-2 py-0.5 rounded">
                          {fac.category}
                        </div>
                      </div>
                      <div className="p-4 space-y-1">
                        <h4 className="text-sm font-bold text-[#102A43]">{fac.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {fac.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between text-xs mt-2">
                      <span className="text-[10px] text-slate-400 font-mono">
                        {fac.slug}
                      </span>
                      <button
                        onClick={() => handleOpenEditFacility(fac)}
                        className="px-3 py-1 rounded bg-[#102A43] text-white text-[11px] font-semibold flex items-center gap-1"
                      >
                        <Edit className="w-3 h-3 text-[#C6A15B]" />
                        <span>Edit Details</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 8. ADMISSION ENQUIRIES CRM                                      */}
          {/* =============================================================== */}
          {activeTab === "enquiries" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search student, parent, phone..."
                      value={enquirySearch}
                      onChange={(e) => setEnquirySearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                    />
                  </div>

                  <select
                    value={enquiryFilter}
                    onChange={(e) => setEnquiryFilter(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                  >
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Admitted">Admitted</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div className="text-xs text-slate-500 font-semibold">
                  Total: {filteredEnquiries.length}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#102A43] text-white uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Class</th>
                        <th className="py-3 px-4">Parent / Mobile</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Message</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredEnquiries.map((enq) => (
                        <tr key={enq.id} className="hover:bg-slate-50">
                          <td className="py-3.5 px-4 font-bold text-[#102A43]">
                            {enq.studentName}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-[#176B67]">
                            {enq.interestedClass}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-slate-800">
                              {enq.parentName}
                            </div>
                            <div className="text-slate-500 font-mono text-[11px]">
                              {enq.mobileNumber}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                            {new Date(enq.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate">
                            {enq.message || "—"}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={enq.status}
                              onChange={(e) =>
                                updateEnquiryStatus(
                                  enq.id,
                                  e.target.value as AdmissionEnquiry["status"]
                                )
                              }
                              className="text-[11px] font-bold px-2 py-1 rounded border"
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Under Review">Under Review</option>
                              <option value="Admitted">Admitted</option>
                              <option value="Archived">Archived</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => deleteEnquiry(enq.id)}
                              className="p-1 text-red-500 hover:bg-red-50 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 9. SCHOOL STATISTICS CONFIGURATION                              */}
          {/* =============================================================== */}
          {activeTab === "stats" && (
            <div className="max-w-2xl space-y-6">
              <div>
                <h3 className="text-base font-serif-title font-bold text-[#102A43]">
                  School Directory Statistics
                </h3>
                <p className="text-xs text-slate-500">
                  Update student count, faculty count, classrooms, and foundation year across the entire website.
                </p>
              </div>

              <form
                onSubmit={handleSaveStats}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Enrolled Students (Current Count)
                    </label>
                    <input
                      type="number"
                      required
                      value={editableStats.students}
                      onChange={(e) =>
                        setEditableStats({
                          ...editableStats,
                          students: parseInt(e.target.value) || 0,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Teaching Faculty Count
                    </label>
                    <input
                      type="number"
                      required
                      value={editableStats.teachers}
                      onChange={(e) =>
                        setEditableStats({
                          ...editableStats,
                          teachers: parseInt(e.target.value) || 0,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Classrooms Count
                    </label>
                    <input
                      type="number"
                      required
                      value={editableStats.classrooms}
                      onChange={(e) =>
                        setEditableStats({
                          ...editableStats,
                          classrooms: parseInt(e.target.value) || 0,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Foundation Year
                    </label>
                    <input
                      type="number"
                      required
                      value={editableStats.established}
                      onChange={(e) =>
                        setEditableStats({
                          ...editableStats,
                          established: parseInt(e.target.value) || 2014,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editableStats.isVerified}
                      onChange={(e) =>
                        setEditableStats({
                          ...editableStats,
                          isVerified: e.target.checked,
                        })
                      }
                      className="rounded text-[#C6A15B]"
                    />
                    <span>
                      Mark figures as reviewed (removes &quot;Pending Verification&quot; badge)
                    </span>
                  </label>
                </div>

                <div className="pt-4 border-t flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#102A43] hover:bg-[#1A3E61] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow flex items-center gap-2"
                  >
                    <Save className="w-3.5 h-3.5 text-[#C6A15B]" />
                    <span>Save Statistics</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* =============================================================== */}
          {/* 10. WEBSITE SETTINGS                                            */}
          {/* =============================================================== */}
          {activeTab === "settings" && (
            <div className="max-w-2xl space-y-6">
              <div>
                <h3 className="text-base font-serif-title font-bold text-[#102A43]">
                  School Information & Marquee Banner
                </h3>
                <p className="text-xs text-slate-500">
                  Update contact placeholders, office working hours, and top marquee notice.
                </p>
              </div>

              <form
                onSubmit={handleSaveSettings}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    School Name (Sample Context)
                  </label>
                  <input
                    type="text"
                    required
                    value={editableSettings.schoolName}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        schoolName: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    UDISE Code (Temporarily Blanked / Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Leave blank or enter code when authorized"
                    value={editableSettings.udiseCode}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        udiseCode: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Campus Address
                  </label>
                  <input
                    type="text"
                    required
                    value={editableSettings.address}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        address: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Office Working Hours
                  </label>
                  <input
                    type="text"
                    value={editableSettings.officeHours}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        officeHours: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / Helpline Desk
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. +91 94150 XXXXX"
                      value={editableSettings.officialPhonePlaceholder}
                      onChange={(e) =>
                        setEditableSettings({
                          ...editableSettings,
                          officialPhonePlaceholder: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Institutional Email Desk
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. info@ssmps.edu.in"
                      value={editableSettings.officialEmailPlaceholder}
                      onChange={(e) =>
                        setEditableSettings({
                          ...editableSettings,
                          officialEmailPlaceholder: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Top Alert / Admissions Notice Bar
                  </label>
                  <input
                    type="text"
                    value={editableSettings.bannerNotice}
                    onChange={(e) =>
                      setEditableSettings({
                        ...editableSettings,
                        bannerNotice: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="pt-4 border-t flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#102A43] hover:bg-[#1A3E61] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow flex items-center gap-2"
                  >
                    <Save className="w-3.5 h-3.5 text-[#C6A15B]" />
                    <span>Save Settings</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
