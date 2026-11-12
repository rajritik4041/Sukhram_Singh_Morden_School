"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Activity, Sparkles, Trophy, Calendar, Users, HeartHandshake, ArrowRight, ShieldCheck, Image as ImageIcon } from "lucide-react";
import { useSchoolData } from "@/lib/store";

export default function StudentLifePage() {
  const { gallery, events } = useSchoolData();

  const activities = [
    {
      title: "Sports & Physical Fitness",
      category: "Athletics",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
      description:
        "Daily morning physical drills, sprint races, relay championships, Kho-Kho, Kabaddi, and badminton foster teamwork, endurance, and healthy competitive discipline.",
      highlights: [
        "Annual Sports Day championship",
        "Inter-house track races & field drills",
        "Traditional Indian team sports (Kho-Kho & Kabaddi)",
        "Daily morning yoga and posture training",
      ],
    },
    {
      title: "Cultural & Performing Arts",
      category: "Heritage",
      image:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
      description:
        "Celebrations of national festivals, folk dances of Uttar Pradesh, patriotic choral singing, and stage dramas that celebrate our rich cultural mosaic.",
      highlights: [
        "Republic Day & Independence Day cultural programs",
        "Folk dance and classical music presentations",
        "Drama, street plays, and stage skits on moral themes",
        "Teacher's Day & Children's Day celebrations",
      ],
    },
    {
      title: "Academic Competitions & Quizzes",
      category: "Intellectual",
      image:
        "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80",
      description:
        "Inter-class debates, elocution contests in Hindi and English, handwriting competitions (सुलेख), and science quiz bowls that sharpen communicative fluency.",
      highlights: [
        "Inter-house Science and General Knowledge quiz bowls",
        "Hindi and English poetry recitation contests",
        "Debate forums on environmental and community issues",
        "Spelling bees and vocabulary challenges",
      ],
    },
    {
      title: "Art, Handcraft & Design",
      category: "Creativity",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      description:
        "Hands-on creative expression through drawing, water coloring, paper origami, clay modeling, poster making, and annual art exhibitions.",
      highlights: [
        "Annual Student Art & Craft Exhibition",
        "Greeting card and festive decoration workshops",
        "Recycled craft and eco-awareness model making",
        "Calligraphy and poster design competitions",
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Student Life"
          subtitle="A vibrant institutional tapestry of athletics, cultural celebrations, academic contests, and creative arts in Madhupur."
          badge="Co-Curricular Realm"
          breadcrumbs={[{ label: "Student Life" }]}
          bgImage="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Narrative */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Holistic Growth
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                Fostering Confidence Beyond the Textbook
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              At Sukhram Singh Modern Public School, education is not confined to the desk. We believe that character is forged on the sports grounds, confidence is built upon the assembly stage, and empathy is deepened through cultural collaboration.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              Our co-curricular calendar offers every student in Classes 1 through 8 continuous opportunities to discover their latent talents, lead their peers, and represent their house with pride.
            </p>
          </div>
        </section>

        {/* Co-curricular pillars */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {activities.map((act) => (
                <div
                  key={act.title}
                  className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div className="relative h-60 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={act.image}
                      alt={act.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-[#102A43]/90 text-[#C6A15B] text-xs font-bold px-3 py-1 rounded-md">
                      {act.category}
                    </div>
                  </div>

                  <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-serif-title font-bold text-[#102A43]">
                        {act.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                        {act.description}
                      </p>

                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#176B67]">
                          Key Highlights:
                        </p>
                        {act.highlights.map((h, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Activity Gallery Snapshot */}
            {gallery.length > 0 && (
              <div className="space-y-6 pt-6 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                      Live Visuals
                    </span>
                    <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                      Recent Student Activities & Celebrations
                    </h3>
                  </div>
                  <Link
                    href="/gallery"
                    className="text-xs font-bold text-[#176B67] hover:text-[#102A43] flex items-center gap-1"
                  >
                    <span>View All ({gallery.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {gallery.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 aspect-[4/3] shadow-sm"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3">
                        <span className="text-[10px] uppercase font-bold text-[#C6A15B]">
                          {item.category}
                        </span>
                        <h4 className="text-xs font-bold text-white line-clamp-1">
                          {item.title}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery teaser */}
            <div className="p-8 rounded-3xl bg-[#102A43] text-white text-center space-y-4">
              <h3 className="text-2xl font-serif-title font-bold text-white">
                View Photos from Recent School Celebrations
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
                Explore our curated gallery showcasing Sports Day sprints, Independence Day drills, and classroom exhibitions.
              </p>
              <div className="pt-2">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C6A15B] hover:bg-[#DFBE7A] text-[#102A43] font-bold text-xs uppercase tracking-wider transition-colors shadow"
                >
                  <span>Open Institutional Gallery</span>
                  <ArrowRight className="w-4 h-4 text-[#102A43]" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

