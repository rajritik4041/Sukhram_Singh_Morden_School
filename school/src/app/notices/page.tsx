"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import NoticeModal from "@/components/common/NoticeModal";
import { useSchoolData } from "@/lib/store";
import { Notice } from "@/types";
import {
  FileText,
  Search,
  Calendar,
  Eye,
  Download,
  Tag,
  AlertCircle,
  Filter,
  ShieldCheck,
} from "lucide-react";

export default function NoticesPage() {
  const { notices } = useSchoolData();
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Admission", "Academic", "Event", "Circular", "Celebration"];

  const filteredNotices = notices.filter((n) => {
    if (!n.published) return false;
    const matchesCategory = selectedCategory === "All" || n.category === selectedCategory;
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenNotice = (notice: Notice) => {
    setSelectedNotice(notice);
    setModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Notices & Circulars"
          subtitle="Official institutional bulletin board for examination datesheets, holiday announcements, circulars, and admission notifications."
          badge="Information Desk"
          breadcrumbs={[{ label: "Notices & Announcements" }]}
        />

        {/* Search & Category Filter Controls */}
        <section className="py-8 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Search Bar */}
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search notices, exams, circulars..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? "bg-[#102A43] text-white shadow-sm"
                        : "bg-[#F7F8FA] text-slate-700 hover:bg-slate-200 border border-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Notices Listing */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            {filteredNotices.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
                <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
                <h3 className="text-lg font-serif-title font-bold text-[#102A43]">
                  No matching notices found
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try adjusting your search query or selecting a different category filter.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#102A43] hover:text-[#C6A15B]"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotices.map((notice) => (
                  <div
                    key={notice.id}
                    className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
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

                      <h3 className="text-base font-serif-title font-bold text-[#102A43] leading-snug">
                        {notice.title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {notice.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => handleOpenNotice(notice)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102A43] hover:text-[#C6A15B] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Read Full Circular</span>
                      </button>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {notice.id.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <NoticeModal
        notice={selectedNotice}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

