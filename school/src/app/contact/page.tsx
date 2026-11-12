"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  ShieldCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Building,
} from "lucide-react";
import { useSchoolData } from "@/lib/store";

export default function ContactPage() {
  const { settings, addEnquiry } = useSchoolData();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "Admission Query",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    addEnquiry({
      parentName: formData.name,
      studentName: formData.name,
      interestedClass: formData.subject,
      mobileNumber: formData.phone,
      email: formData.email,
      message: formData.message,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <PageHero
          title="Contact & Location"
          subtitle="Official institutional contact desk, verified address, office timings, and visitor directions in Madhupur, Robertsganj."
          badge="Campus Reach"
          breadcrumbs={[{ label: "Contact Us" }]}
        />

        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Contact Information Cards (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                    Institutional Desk
                  </span>
                  <h2 className="text-3xl font-serif-title font-bold text-[#102A43]">
                    Reach Our Administrative Office
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    We welcome inquiries regarding admissions, student documents, syllabus details, and campus visits.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Address */}
                  <div className="p-5 rounded-2xl bg-[#F7F8FA] border border-slate-200 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#102A43] text-[#C6A15B] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 text-xs">
                      <h4 className="font-bold text-[#102A43] text-sm">Campus Address</h4>
                      <p className="text-slate-600 leading-relaxed">
                        {settings.schoolName || "Sukhram Singh Modern Public School"}<br />
                        {settings.address || "Village: Madhupur (Bat Bantara), Block: Robertsganj, District: Sonbhadra, Uttar Pradesh – 231216"}
                      </p>
                      <p className="text-[11px] font-semibold text-[#176B67] pt-1">
                        Government UDISE Code: {settings.udiseCode || "09700319517"}
                      </p>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="p-5 rounded-2xl bg-[#F7F8FA] border border-slate-200 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#102A43] text-[#C6A15B] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 text-xs">
                      <h4 className="font-bold text-[#102A43] text-sm">Office Timings</h4>
                      <p className="text-slate-600">
                        {settings.officeHours || "Monday to Saturday: 8:00 AM – 2:30 PM"}
                      </p>
                      <p className="text-slate-500">
                        Closed on Sundays and Gazetted Holidays
                      </p>
                    </div>
                  </div>

                  {/* Contact Number & Email Status */}
                  <div className="p-5 rounded-2xl bg-[#F7F8FA] border border-slate-200 space-y-2 text-xs">
                    <h4 className="font-bold text-[#102A43] text-sm">
                      Official Phone & Electronic Mail
                    </h4>
                    {settings.officialPhonePlaceholder && !settings.officialPhonePlaceholder.includes("Being updated") ? (
                      <div className="flex items-center gap-2 text-slate-700">
                        <Phone className="w-4 h-4 text-[#176B67]" />
                        <a href={`tel:${settings.officialPhonePlaceholder}`} className="hover:underline font-semibold">
                          {settings.officialPhonePlaceholder}
                        </a>
                      </div>
                    ) : null}
                    {settings.officialEmailPlaceholder && !settings.officialEmailPlaceholder.includes("Being updated") ? (
                      <div className="flex items-center gap-2 text-slate-700">
                        <Mail className="w-4 h-4 text-[#176B67]" />
                        <a href={`mailto:${settings.officialEmailPlaceholder}`} className="hover:underline font-semibold">
                          {settings.officialEmailPlaceholder}
                        </a>
                      </div>
                    ) : null}
                    <p className="text-slate-600">
                      {settings.officialPhonePlaceholder || "Official telephone lines and dedicated school email addresses are maintained by school administration."}
                    </p>
                    <div className="p-3 bg-white rounded-lg border border-slate-200 text-slate-500 text-[11px]">
                      For urgent inquiries, please visit the campus administrative office in person during operational hours.
                    </div>
                  </div>

                  {/* Independent Sample Disclaimer */}
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong>Note:</strong> This website is an independent sample design created for demonstration purposes only. It is not the official website of Sukhram Singh Modern Public School and has not been approved or endorsed by the school.
                    </p>
                  </div>
                </div>
              </div>

              {/* Functional Message / Enquiry Form (7 cols) */}
              <div className="lg:col-span-7">
                <div className="p-8 sm:p-10 rounded-3xl bg-[#F7F8FA] border border-slate-200 shadow-sm space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                      Send a Message
                    </span>
                    <h3 className="text-2xl font-serif-title font-bold text-[#102A43] mt-1">
                      Direct Communication Form
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Our administrative team reviews incoming inquiries during regular office hours.
                    </p>
                  </div>

                  {isSuccess ? (
                    <div className="text-center py-8 space-y-3">
                      <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-300">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="text-xl font-serif-title font-bold text-[#102A43]">
                        Message Delivered Successfully
                      </h4>
                      <p className="text-xs text-slate-600 max-w-sm mx-auto">
                        Thank you for reaching out. We will attend to your query at the earliest during operational hours.
                      </p>
                      <button
                        onClick={() => {
                          setIsSuccess(false);
                          setFormData({
                            name: "",
                            phone: "",
                            email: "",
                            subject: "Admission Query",
                            message: "",
                          });
                        }}
                        className="px-5 py-2 rounded-lg bg-[#102A43] text-white text-xs font-semibold uppercase tracking-wider"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Your Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Mobile Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="10-digit mobile"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                          </label>
                          <input
                            type="email"
                            placeholder="user@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Purpose of Message
                          </label>
                          <select
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                          >
                            <option value="Admission Query">Admission Query</option>
                            <option value="Transfer Certificate / Documents">
                              Transfer Certificate / Documents
                            </option>
                            <option value="Fee & Accounts Information">
                              Fee & Accounts Information
                            </option>
                            <option value="General Information">General Information</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Message Content <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Please write your detailed enquiry or visitor request..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B] resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 px-4 bg-[#102A43] hover:bg-[#1A3E61] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow"
                      >
                        <Send className="w-4 h-4 text-[#C6A15B]" />
                        <span>Send Message to Office</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map & Directions Section */}
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#176B67]">
                  Visitor Navigation
                </span>
                <h3 className="text-2xl font-serif-title font-bold text-[#102A43]">
                  Location Map & Directions
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Located in Madhupur, Bat Bantara, Robertsganj, Sonbhadra – 231216.
                </p>
              </div>

              <a
                href="https://maps.google.com/?q=Sukhram+Singh+Modern+Public+School+Madhupur+Robertsganj+Sonbhadra"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-[#102A43] hover:text-[#C6A15B] transition-colors"
              >
                <span>Open in Google Maps Application</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Interactive / Visual Map Card */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-white">
              <div className="h-96 w-full relative bg-slate-100">
                <iframe
                  title="School Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115852.1764654084!2d83.00350435!3d24.6980556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398efcd2ebc11439%3A0xea8db1d5e3c79a29!2sRobertsganj%2C%20Uttar%20Pradesh%20231216!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-4 bg-white border-t border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-4">
                <span>
                  <strong>Transit Landmark:</strong> Accessible via Bat Bantara connecting road in Madhupur, Robertsganj.
                </span>
                <span className="text-[#176B67] font-semibold">
                  School UDISE: 09700319517
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

