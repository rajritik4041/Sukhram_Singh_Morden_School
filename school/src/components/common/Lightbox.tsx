"use client";

import React, { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Calendar, Tag } from "lucide-react";
import { GalleryItem } from "@/types";

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export default function Lightbox({
  items,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  const currentItem = items[currentIndex];

  const handlePrev = useCallback(() => {
    onNavigate((currentIndex - 1 + items.length) % items.length);
  }, [currentIndex, items.length, onNavigate]);

  const handleNext = useCallback(() => {
    onNavigate((currentIndex + 1) % items.length);
  }, [currentIndex, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentItem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
      {/* Top Bar with counter & close */}
      <div className="absolute top-4 inset-x-4 max-w-7xl mx-auto flex items-center justify-between z-10 text-white">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase font-bold tracking-widest text-[#C6A15B] bg-white/10 px-3 py-1 rounded-full border border-white/15">
            {currentIndex + 1} / {items.length}
          </span>
          <span className="text-xs text-slate-300 font-medium hidden sm:inline-block">
            Sukhram Singh Modern Public School Archives
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          aria-label="Close lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Buttons */}
      {items.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white bg-black/50 hover:bg-[#102A43] hover:text-[#C6A15B] border border-white/20 rounded-full transition-all duration-200 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white bg-black/50 hover:bg-[#102A43] hover:text-[#C6A15B] border border-white/20 rounded-full transition-all duration-200 z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Main Image Container */}
      <div className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentItem.imageUrl}
          alt={currentItem.title}
          className="max-h-[70vh] w-auto object-contain rounded-lg shadow-2xl border border-white/10"
        />

        {/* Caption Card */}
        <div className="w-full max-w-2xl mt-4 p-4 rounded-xl bg-slate-900/90 border border-white/15 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <h4 className="text-base font-serif-title font-bold text-white">
              {currentItem.title}
            </h4>
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <span className="flex items-center gap-1 text-[#C6A15B]">
                <Tag className="w-3.5 h-3.5" />
                <span>{currentItem.category}</span>
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{currentItem.date}</span>
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentItem.caption}
          </p>
        </div>
      </div>
    </div>
  );
}

