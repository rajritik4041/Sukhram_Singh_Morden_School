"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import Lightbox from "@/components/common/Lightbox";
import { useSchoolData } from "@/lib/store";
import { GalleryItem } from "@/types";
import { Image as ImageIcon, Eye, Tag, Calendar, Sparkles } from "lucide-react";

export default function GalleryPage() {
  const { gallery } = useSchoolData();
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = [
    "All",
    "Campus",
    "Classrooms",
    "Faculty",
    "Sports",
    "Cultural Activities",
    "Events",
    "Student Activities",
  ];

  const filteredGallery = gallery.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  const openLightboxAt = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Campus Photo Gallery"
          subtitle="A visual chronicle of classrooms, learning activities, sports achievements, and cultural celebrations in Madhupur."
          badge="Visual Archive"
          breadcrumbs={[{ label: "Gallery" }]}
          bgImage="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Category Filter Pills */}
        <section className="py-8 bg-white border-b border-slate-200 sticky top-[73px] z-30 backdrop-blur-md bg-white/95">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-[#102A43] text-white shadow"
                      : "bg-[#F7F8FA] text-slate-700 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Masonry / Responsive Grid */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-6 flex items-center justify-between text-xs text-slate-500">
              <span>
                Showing {filteredGallery.length} photograph{filteredGallery.length === 1 ? "" : "s"}
              </span>
              <span>Click any photograph to view in full resolution</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredGallery.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => openLightboxAt(index)}
                  className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-64 overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-[#102A43]/90 text-[#C6A15B] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                      {item.category}
                    </div>

                    <div className="absolute inset-0 bg-[#102A43]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 text-[#102A43] flex items-center justify-center shadow-lg">
                        <Eye className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-1">
                    <h4 className="text-sm font-bold text-[#102A43] group-hover:text-[#176B67] transition-colors leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {item.caption}
                    </p>
                    <div className="pt-2 text-[10px] text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#C6A15B]" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Lightbox Modal */}
      <Lightbox
        items={filteredGallery}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setCurrentIndex(newIdx)}
      />
    </div>
  );
}

