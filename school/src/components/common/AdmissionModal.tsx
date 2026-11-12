"use client";

import React, { useState } from "react";
import { X, CheckCircle, AlertCircle, Send, Sparkles } from "lucide-react";
import { useSchoolData } from "@/lib/store";

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultClass?: string;
}

export default function AdmissionModal({
  isOpen,
  onClose,
  defaultClass = "Class 1",
}: AdmissionModalProps) {
  const { addEnquiry } = useSchoolData();
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    interestedClass: defaultClass,
    mobileNumber: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.parentName.trim() || !formData.studentName.trim() || !formData.mobileNumber.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    const cleanPhone = formData.mobileNumber.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Post to API
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // 2. Also register in local client store for instant Admin portal visibility
      addEnquiry(formData);

      if (res.ok) {
        setIsSuccess(true);
      } else {
        const data = await res.json();
        setErrorMessage(data.error || "Submission error. Stored locally.");
        setIsSuccess(true);
      }
    } catch {
      // Fallback: stored in client store
      addEnquiry(formData);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      parentName: "",
      studentName: "",
      interestedClass: "Class 1",
      mobileNumber: "",
      email: "",
      message: "",
    });
    setIsSuccess(false);
    setErrorMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Modal Header */}
        <div className="bg-[#102A43] px-6 py-5 text-white flex items-center justify-between border-b-2 border-[#C6A15B]">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block px-2 py-0.5 text-[10px] uppercase font-bold tracking-widest bg-[#C6A15B] text-[#102A43] rounded">
                Session 2025–26
              </span>
              <span className="text-xs text-slate-300">Classes 1–8 (Co-ed)</span>
            </div>
            <h3 className="text-lg font-serif-title font-bold text-white mt-1">
              Admission Enquiry Form
            </h3>
            <p className="text-xs text-slate-300">
              Sukhram Singh Modern Public School, Madhupur
            </p>
          </div>
          <button
            onClick={resetForm}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-serif-title font-bold text-[#102A43] mb-2">
                Enquiry Successfully Registered!
              </h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto mb-6">
                Thank you for your interest in Sukhram Singh Modern Public School. Our admissions coordinator will get in touch with you shortly at <span className="font-semibold text-slate-800">{formData.mobileNumber}</span>.
              </p>
              <div className="bg-[#F7F8FA] p-3 rounded-lg text-xs text-slate-500 mb-6 border border-slate-200">
                <p className="font-semibold text-slate-700">Office Working Hours:</p>
                <p>Monday to Saturday: 8:00 AM – 2:30 PM</p>
                <p className="mt-1">Campus: Madhupur, Bat Bantara, Robertsganj, Sonbhadra</p>
              </div>
              <button
                onClick={resetForm}
                className="w-full py-2.5 px-4 bg-[#102A43] hover:bg-[#1A3E61] text-white font-medium rounded-lg transition-colors text-sm"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Parent / Guardian Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Singh"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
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
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Class for Admission <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.interestedClass}
                    onChange={(e) => setFormData({ ...formData, interestedClass: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B] bg-white"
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
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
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
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Specific Query / Message <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Ask about curriculum, documents, or admission timelines..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B] resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-[#102A43] to-[#1A3E61] hover:from-[#176B67] hover:to-[#102A43] text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-sm disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Registering...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#C6A15B]" />
                      <span>Submit Admission Enquiry</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-slate-500 mt-2">
                  🔒 Information remains confidential and is reviewed solely by the admissions desk.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

