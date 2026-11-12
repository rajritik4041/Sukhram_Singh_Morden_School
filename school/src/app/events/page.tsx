"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { useSchoolData } from "@/lib/store";
import { Calendar, Clock, MapPin, Tag, ArrowRight, Sparkles } from "lucide-react";

export default function EventsPage() {
  const { events } = useSchoolData();
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");

  const displayedEvents = events.filter((e) =>
    activeTab === "upcoming" ? e.isUpcoming : !e.isUpcoming
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Events & Calendar"
          subtitle="Annual Sports Day, science exhibitions, national celebrations, and academic meets at Sukhram Singh Modern Public School."
          badge="Campus Calendar"
          breadcrumbs={[{ label: "Events & Calendar" }]}
          bgImage="https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Tab Controls */}
        <section className="py-8 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab("upcoming")}
                  className={`px-5 py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider transition-all ${
                    activeTab === "upcoming"
                      ? "bg-[#102A43] text-white shadow"
                      : "bg-[#F7F8FA] text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  Upcoming Events
                </button>
                <button
                  onClick={() => setActiveTab("past")}
                  className={`px-5 py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider transition-all ${
                    activeTab === "past"
                      ? "bg-[#102A43] text-white shadow"
                      : "bg-[#F7F8FA] text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  Past Highlights
                </button>
              </div>

              <span className="text-xs text-slate-500 hidden sm:inline-block">
                Showing {displayedEvents.length} event{displayedEvents.length === 1 ? "" : "s"}
              </span>
            </div>
          </div>
        </section>

        {/* Events Grid */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            {displayedEvents.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-2">
                <Calendar className="w-10 h-10 text-slate-400 mx-auto" />
                <h3 className="text-lg font-serif-title font-bold text-[#102A43]">
                  No {activeTab} events scheduled
                </h3>
                <p className="text-xs text-slate-500">
                  Please check back shortly or browse our notices for recent updates.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedEvents.map((event) => (
                  <div
                    key={event.id}
                    className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
                  >
                    <div className="relative h-52 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 bg-[#102A43]/90 text-[#C6A15B] text-xs font-bold px-3 py-1 rounded-md">
                        {event.category}
                      </div>
                    </div>

                    <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span className="flex items-center gap-1 font-semibold text-[#176B67]">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{event.date}</span>
                          </span>
                          {event.time && (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{event.time}</span>
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="text-lg font-serif-title font-bold text-[#102A43] leading-snug">
                          {event.title}
                        </h3>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {event.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1 truncate max-w-[200px]">
                          <MapPin className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
                          <span>{event.location}</span>
                        </span>
                        <span className="text-[10px] font-mono uppercase">
                          {event.id}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

