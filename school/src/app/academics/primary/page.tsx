import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { BookOpen, Sparkles, CheckCircle, ArrowRight, HeartHandshake, Smile, ShieldCheck } from "lucide-react";

export default function PrimaryEducationPage() {
  const primarySubjects = [
    {
      name: "Hindi Language & Literature",
      desc: "Reading fluency, vocabulary building, handwriting practice (सुलेख), storytelling, and grammatical basics.",
    },
    {
      name: "English Foundation",
      desc: "Phonics, alphabet recognition, beginner sentence formation, simple conversational exercises, and spelling.",
    },
    {
      name: "Mathematics & Numeracy",
      desc: "Number sense, addition, subtraction, multiplication tables, mental math, and practical measurement.",
    },
    {
      name: "Environmental Studies (EVS)",
      desc: "Awareness of family, community, plants, animals, seasons, personal hygiene, and clean environment.",
    },
    {
      name: "Creative Arts & Handcraft",
      desc: "Drawing, coloring, paper craft, clay modeling, and artistic self-expression.",
    },
    {
      name: "Physical Drills & Moral Values",
      desc: "Morning assemblies, posture exercises, team games, moral stories, and respectful habits.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Primary Education"
          subtitle="Classes 1 to 5: Building solid foundational literacy, numeracy, creative expression, and joy in daily learning."
          badge="Foundational Stage"
          breadcrumbs={[
            { label: "Academics", href: "/academics" },
            { label: "Primary Education" },
          ]}
          bgImage="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Introduction */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Classes 1 to 5 (Ages 6 to 10)
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                The Foundational Years of Discovery
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              The primary stage at Sukhram Singh Modern Public School is designed to foster a warm, welcoming, and intellectually stimulating atmosphere. Here, children transition from early childhood into structured academic learning, learning to express their thoughts clearly, read with comprehension, and calculate with confidence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 text-center">
                <Smile className="w-6 h-6 text-[#176B67] mx-auto mb-2" />
                <h4 className="text-xs font-bold text-[#102A43]">Play-Way Pedagogy</h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Learning through games, visuals, and interactive tasks.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 text-center">
                <BookOpen className="w-6 h-6 text-[#C6A15B] mx-auto mb-2" />
                <h4 className="text-xs font-bold text-[#102A43]">Dual Language Focus</h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Balanced emphasis on Hindi and English literacy.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 text-center">
                <HeartHandshake className="w-6 h-6 text-[#176B67] mx-auto mb-2" />
                <h4 className="text-xs font-bold text-[#102A43]">Individual Attention</h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Patient guidance tailored to each child&apos;s pace.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Primary Curriculum Grid */}
        <section className="py-16 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Subjects & Activities
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#102A43]">
                Primary Curricular Framework
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {primarySubjects.map((sub) => (
                <div
                  key={sub.name}
                  className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-2"
                >
                  <h4 className="text-base font-bold text-[#102A43]">{sub.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{sub.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Next Step Links */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-serif-title font-bold text-[#102A43]">
                Looking ahead to Classes 6–8?
              </h4>
              <p className="text-xs text-slate-500">
                Explore our Upper Primary academic development program.
              </p>
            </div>
            <Link
              href="/academics/upper-primary"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#102A43] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#1A3E61] transition-colors"
            >
              <span>Upper Primary Education</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

