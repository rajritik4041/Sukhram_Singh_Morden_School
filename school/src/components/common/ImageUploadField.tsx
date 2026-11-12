"use client";

import React, { useRef } from "react";
import { Upload, Image as ImageIcon, Link as LinkIcon, Sparkles, X } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  required?: boolean;
  helpText?: string;
}

const PRESET_IMAGES = [
  {
    name: "Campus Exterior",
    url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Classroom Learning",
    url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Sports & Athletics",
    url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Computer & ICT Lab",
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Science Exhibition",
    url: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Cultural Celebration",
    url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "School Library",
    url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function ImageUploadField({
  label,
  value,
  onChange,
  required = false,
  helpText = "Paste image URL, upload from device, or pick a preset.",
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file (JPG, PNG, WebP).");
      return;
    }

    // Limit to 3MB for localStorage capacity
    if (file.size > 3 * 1024 * 1024) {
      alert("Image size should be under 3MB. Please choose a smaller image or paste a URL.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        onChange(result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-[11px] text-red-500 hover:text-red-700 flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            <span>Clear Image</span>
          </button>
        )}
      </div>

      {/* URL Input & Upload Button */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="relative flex-1">
          <LinkIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            required={required}
            placeholder="https://images.unsplash.com/... or data:image/..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C6A15B] focus:border-[#C6A15B] font-mono text-slate-700"
          />
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shrink-0"
        >
          <Upload className="w-3.5 h-3.5 text-[#176B67]" />
          <span>Upload File</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />
      </div>

      {/* Preset Suggestions */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] scrollbar-none">
        <span className="text-slate-400 font-semibold shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#C6A15B]" /> Presets:
        </span>
        {PRESET_IMAGES.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => onChange(preset.url)}
            className="px-2 py-0.5 rounded bg-slate-50 hover:bg-slate-200 border border-slate-200 text-slate-600 shrink-0 text-[10px] font-medium transition-colors"
          >
            {preset.name}
          </button>
        ))}
      </div>

      {/* Live Thumbnail Preview */}
      {value && (
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
          <div className="w-16 h-14 rounded-lg overflow-hidden bg-slate-200 border border-slate-300 shrink-0 relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Live Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                // fallback if image fails to load
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=400&q=80";
              }}
            />
          </div>
          <div className="text-[11px] text-slate-600 truncate flex-1">
            <span className="font-semibold text-emerald-700 flex items-center gap-1">
              ✓ Image Loaded Successfully
            </span>
            <span className="text-slate-400 text-[10px] truncate block mt-0.5 font-mono">
              {value.startsWith("data:") ? "Local File (Base64)" : value}
            </span>
          </div>
        </div>
      )}

      {helpText && !value && (
        <p className="text-[10px] text-slate-400">{helpText}</p>
      )}
    </div>
  );
}

