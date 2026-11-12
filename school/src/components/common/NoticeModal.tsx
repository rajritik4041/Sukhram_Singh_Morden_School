"use client";

import React from "react";
import { X, Calendar, Download, FileText, ShieldCheck, Printer, Tag } from "lucide-react";
import { Notice } from "@/types";

interface NoticeModalProps {
  notice: Notice | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function NoticeModal({ notice, isOpen, onClose }: NoticeModalProps) {
  if (!isOpen || !notice) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([
      `SUKHRAM SINGH MODERN PUBLIC SCHOOL, MADHUPUR, SONBHADRA\n` +
      `UDISE: 09700319517 | ESTABLISHED 2014\n\n` +
      `OFFICIAL NOTICE: ${notice.title}\n` +
      `Category: ${notice.category} | Date: ${notice.date}\n\n` +
      `Summary:\n${notice.summary}\n\n` +
      `Detailed Notice:\n${notice.content}\n\n` +
      `Issued under authority of Sukhram Singh Modern Public School Administrative Desk.`
    ], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${notice.id}-${notice.title.slice(0, 25).replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Notice Header */}
        <div className="bg-[#102A43] text-white p-6 border-b-2 border-[#C6A15B]">
          <div className="flex items-center justify-between gap-4 mb-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[#C6A15B] text-[#102A43]">
                {notice.category}
              </span>
              {notice.isImportant && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-red-600 text-white">
                  High Priority
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3 className="text-lg sm:text-xl font-serif-title font-bold text-white leading-snug">
            {notice.title}
          </h3>

          <div className="flex items-center gap-4 text-xs text-slate-300 mt-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>Published: {notice.date}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>UDISE: 09700319517</span>
            </span>
          </div>
        </div>

        {/* Notice Body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          <div className="p-3.5 rounded-lg bg-[#F7F8FA] border-l-4 border-[#C6A15B] text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
            {notice.summary}
          </div>

          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line space-y-3">
            {notice.content}
          </div>

          {/* Official Endorsement Stamp */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <div>
              <p className="font-semibold text-slate-800">
                Sukhram Singh Modern Public School
              </p>
              <p>Madhupur, Bat Bantara, Robertsganj, Sonbhadra, UP</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-mono text-[10px] uppercase font-bold">
                REF: {notice.id.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#102A43] hover:bg-[#1A3E61] rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>Download Notice</span>
            </button>
            <button
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print</span>
            </button>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

