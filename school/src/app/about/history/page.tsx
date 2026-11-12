import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Calendar, Compass, ShieldCheck, ArrowRight, BookOpen, Sparkles } from "lucide-react";

export default function HistoryPage() {
  const milestones = [
    {
      year: "2014",
      title: "Foundation of the Institution",
      description:
        "Sukhram Singh Modern Public School was formally established in Madhupur (Bat Bantara), Robertsganj, Sonbhadra, driven by a dedicated commitment to bring structured, disciplined schooling to children of the local community.",
      badge: "Inaugural Milestone",
    },
    {
      year: "2016–2018",
      title: "Consolidation of Primary Education (Classes 1–5)",
      description:
        "Focus on establishing a robust foundational literacy and numeracy curriculum. Development of early reading habits through the school library and recruitment of qualified educators.",
      badge: "Academic Growth",
    },
    {
      year: "2019–2021",
      title: "Expansion of Upper Primary Division (Classes 6–8)",
      description:
        "Extension of instructional facilities to upper primary schooling. Establishment of the foundational computer science curriculum and structured science and social inquiry learning.",
      badge: "Curricular Expansion",
    },
    {
      year: "2022–Present",
      title: "Infrastructure Modernization & Digital Integration",
      description:
        "Incorporation of digital learning tools, ongoing teacher pedagogical workshops, and reinforcement of campus amenities including clean drinking water and separate sanitation facilities.",
      badge: "Modern Era",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="History & Legacy"
          subtitle="A decade of foundational education, community trust, and academic commitment in Madhupur, Robertsganj."
          badge="Institutional Heritage"
          breadcrumbs={[
            { label: "About Institution", href: "/about" },
            { label: "History & Legacy" },
          ]}
        />

        {/* Narrative Section */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                A Decade of Service
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                Our Educational Journey in Sonbhadra
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              When Sukhram Singh Modern Public School opened its doors in 2014, the goal was simple yet profound: to establish an institutional sanctuary where children from Madhupur and neighboring villages of Robertsganj could receive quality education infused with respect, discipline, and modern pedagogical rigor.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              Over the past decade, the school has grown steadily from its initial foundational batches into a comprehensive elementary institution instructing Classes 1 through 8. Registered with UDISE Code <strong>09700319517</strong>, the school remains anchored in its founding ethos — that every child possesses unique potential worthy of patient mentorship.
            </p>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Institutional Milestones
              </span>
              <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                Timeline of Development (2014 – Present)
              </h3>
            </div>

            <div className="relative border-l-2 border-[#C6A15B]/40 ml-4 md:ml-32 space-y-12">
              {milestones.map((m, index) => (
                <div key={m.year} className="relative pl-8 group">
                  {/* Timeline Node */}
                  <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#102A43] border-4 border-white text-[#C6A15B] flex items-center justify-center shadow">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>

                  {/* Year Tag on Left (for desktop) */}
                  <div className="hidden md:block absolute -left-36 top-1 text-right w-24">
                    <span className="text-xl font-serif-title font-bold text-[#102A43]">
                      {m.year}
                    </span>
                  </div>

                  {/* Milestone Card */}
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="md:hidden text-lg font-serif-title font-bold text-[#102A43]">
                        {m.year}
                      </span>
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#102A43]/5 text-[#102A43]">
                        {m.badge}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-[#102A43]">
                      {m.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Banner */}
        <section className="py-12 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-4">
            <h3 className="text-xl font-serif-title font-bold text-[#102A43]">
              Continuing Our Legacy into Tomorrow
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
              We continue to adapt our academic methods to prepare young scholars for the evolving world while preserving our cultural roots.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <Link
                href="/about/vision-mission"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#176B67] transition-colors"
              >
                <span>Read Vision & Mission</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

