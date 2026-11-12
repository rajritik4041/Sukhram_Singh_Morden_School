"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import {
  GraduationCap,
  Sparkles,
  FileText,
  CheckCircle2,
  AlertCircle,
  Send,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Clock,
} from "lucide-react";
import { admissionFaqs } from "@/lib/data";
import { useSchoolData } from "@/lib/store";

export default function AdmissionsPage() {
  const { addEnquiry } = useSchoolData();

  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    interestedClass: "Class 1",
    mobileNumber: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.parentName.trim() || !formData.studentName.trim() || !formData.mobileNumber.trim()) {
      setErrorMessage("Please complete all required fields (Parent Name, Student Name, Class, and Mobile Number).");
      return;
    }

    const cleanPhone = formData.mobileNumber.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setErrorMessage("Please provide a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);

    try {
      // API call
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // Update local storage store
      addEnquiry(formData);

      if (res.ok) {
        setIsSuccess(true);
      } else {
        const data = await res.json();
        setErrorMessage(data.error || "Submission error. Form saved locally.");
        setIsSuccess(true);
      }
    } catch {
      addEnquiry(formData);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const requiredDocuments = [
    "Original and photocopy of Student Birth Certificate (नगर पालिका / ग्राम पंचायत).",
    "Previous Class Report Card & School Transfer Certificate (for Classes 2 through 8).",
    "Photocopy of Student and Parent / Guardian Aadhar Cards.",
    "Four recent passport-size color photographs of the student.",
    "Passport-size photograph of both father and mother / guardian.",
    "Duly filled and signed School Admission Application Form.",
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Admissions 2025–26"
          subtitle="Enrolling students in Classes 1 through 8. Discover an encouraging, disciplined, and nurturing environment for your child in Madhupur, Robertsganj."
          badge="Admissions Open"
          breadcrumbs={[{ label: "Admissions" }]}
          bgImage="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1800&q=80"
        />

        {/* Overview & Criteria */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                    Session 2025–2026
                  </span>
                  <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                    Welcome to the Admissions Portal
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Sukhram Singh Modern Public School welcomes applications for boys and girls seeking admission into <strong>Classes 1 through 8</strong> for the upcoming academic session. As a recognized elementary institution (UDISE: 09700319517), our admissions process is open, transparent, and student-focused.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 space-y-1">
                    <span className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                      Eligibility (Age Criteria)
                    </span>
                    <p className="text-xs text-slate-600">
                      Minimum 6 years for Class 1 as of academic commencement, with sequential progression through Class 8.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F7F8FA] border border-slate-200 space-y-1">
                    <span className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                      Admissions Office
                    </span>
                    <p className="text-xs text-slate-600">
                      Open Monday to Saturday: 8:00 AM to 2:30 PM at the school campus in Madhupur.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/admissions/procedure"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
                  >
                    <span>View Step-by-Step Procedure</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-slate-300">•</span>
                  <Link
                    href="/admissions/fee-structure"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A43] hover:text-[#C6A15B] transition-colors"
                  >
                    <span>Fee Structure Guidelines</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Quick Status Card */}
              <div className="lg:col-span-5">
                <div className="p-8 rounded-3xl bg-[#102A43] text-white space-y-6 shadow-xl border-t-4 border-[#C6A15B]">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#C6A15B] text-[#102A43]">
                      Now Accepting Enquiries
                    </span>
                    <span className="text-xs text-slate-300">Classes 1–8</span>
                  </div>

                  <h3 className="text-2xl font-serif-title font-bold text-white">
                    Apply Online or Visit Campus
                  </h3>

                  <div className="space-y-3 text-xs text-slate-300">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      <span>Academic Session: 2025–2026</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      <span>Enquiry Desk: Mon–Sat, 8:00 AM – 2:30 PM</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      <span>Government UDISE Code: 09700319517</span>
                    </div>
                  </div>

                  <a
                    href="#enquiry"
                    className="block w-full text-center py-3 px-4 rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#DFBE7A] text-[#102A43] font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all"
                  >
                    Go to Online Enquiry Form
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Required Documents Section */}
        <section id="documents" className="py-16 bg-[#F7F8FA] border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-2 text-center max-w-xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Checklist
              </span>
              <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                Required Admission Documents
              </h3>
              <p className="text-xs text-slate-500">
                Please bring self-attested copies along with original documents for in-person verification.
              </p>
            </div>

            <div className="space-y-3 pt-4">
              {requiredDocuments.map((doc, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#176B67] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {doc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* INLINE ADMISSION ENQUIRY FORM                                            */}
        {/* ========================================================================= */}
        <section id="enquiry" className="py-20 bg-white border-b border-slate-200 scroll-mt-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-8">
            <div className="text-center space-y-2 mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Direct Registration
              </span>
              <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                Online Admission Enquiry Form
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
                Submit this enquiry form and our admissions desk will contact you with admission availability, curriculum details, and visit schedules.
              </p>
            </div>

            <div className="bg-[#F7F8FA] p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
              {isSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-300">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                    Enquiry Registered Successfully!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-800">{formData.parentName}</span>. Your enquiry for <span className="font-semibold text-slate-800">{formData.studentName}</span> ({formData.interestedClass}) has been submitted to the school desk.
                  </p>
                  <p className="text-xs text-slate-500">
                    Our admissions office will contact you at <span className="font-semibold">{formData.mobileNumber}</span>.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setIsSuccess(false);
                        setFormData({
                          parentName: "",
                          studentName: "",
                          interestedClass: "Class 1",
                          mobileNumber: "",
                          email: "",
                          message: "",
                        });
                      }}
                      className="px-6 py-2.5 rounded-lg bg-[#102A43] text-white text-xs uppercase font-bold tracking-wider hover:bg-[#1A3E61] transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Parent / Guardian Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rameshwar Prasad"
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Student Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aditya Kumar"
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Seeking Admission in Class <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.interestedClass}
                        onChange={(e) => setFormData({ ...formData, interestedClass: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                      >
                        <optgroup label="Primary Division">
                          <option value="Class 1">Class 1</option>
                          <option value="Class 2">Class 2</option>
                          <option value="Class 3">Class 3</option>
                          <option value="Class 4">Class 4</option>
                          <option value="Class 5">Class 5</option>
                        </optgroup>
                        <optgroup label="Upper Primary Division">
                          <option value="Class 6">Class 6</option>
                          <option value="Class 7">Class 7</option>
                          <option value="Class 8">Class 8</option>
                        </optgroup>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Parent Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={formData.mobileNumber}
                        onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      placeholder="parent@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Questions / Special Notes <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share details about previous schooling, transfer certificates, or questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B] resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-4 bg-gradient-to-r from-[#102A43] via-[#176B67] to-[#102A43] hover:from-[#176B67] hover:to-[#102A43] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#C6A15B]" />
                          <span>Submit Online Admission Enquiry</span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-slate-500 mt-2">
                      🔒 Your data is kept strictly confidential and only accessed by school administrative staff.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                Clarifications
              </span>
              <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                Frequently Asked Admission Questions
              </h3>
            </div>

            <div className="space-y-3">
              {admissionFaqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={i}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm text-[#102A43] hover:bg-slate-50 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C6A15B] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

