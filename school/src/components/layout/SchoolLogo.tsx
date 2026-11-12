import React from "react";
import Link from "next/link";

interface SchoolLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export default function SchoolLogo({
  variant = "light",
  size = "md",
  showText = true,
}: SchoolLogoProps) {
  const iconSizes = {
    sm: "w-10 h-10",
    md: "w-13 h-13",
    lg: "w-16 h-16",
  };

  const isLight = variant === "light";

  return (
    <Link href="/" className="group flex items-center gap-3.5 select-none focus:outline-none">
      <div className={`relative ${iconSizes[size]} shrink-0 transition-transform duration-300 group-hover:scale-105`}>
        {/* Custom SVG Institutional Crest */}
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
          {/* Outer Gold Shield Border */}
          <path
            d="M50 4L16 18V48C16 70 31 89 50 96C69 89 84 70 84 48V18L50 4Z"
            fill="#102A43"
            stroke="#C6A15B"
            strokeWidth="3.5"
          />
          {/* Inner Inset Border */}
          <path
            d="M50 10L22 22V48C22 66 34 82 50 88C66 82 78 66 78 48V22L50 10Z"
            stroke="#C6A15B"
            strokeWidth="1.2"
            strokeDasharray="2 2"
            opacity="0.8"
          />
          {/* Knowledge Torch */}
          <path d="M50 20L53 32H47L50 20Z" fill="#C6A15B" />
          <path d="M50 16C50 16 54 22 50 25C46 22 50 16 50 16Z" fill="#E8B923" />
          {/* Open Book */}
          <path
            d="M32 46C38 43 45 44 50 47C55 44 62 43 68 46V64C62 61 55 62 50 65C45 62 38 61 32 64V46Z"
            fill="#F7F8FA"
            stroke="#C6A15B"
            strokeWidth="1.8"
          />
          <line x1="50" y1="47" x2="50" y2="65" stroke="#102A43" strokeWidth="1.5" />
          <path d="M36 51C40 49 45 50 48 51.5" stroke="#102A43" strokeWidth="1" strokeLinecap="round" />
          <path d="M36 56C40 54 45 55 48 56.5" stroke="#102A43" strokeWidth="1" strokeLinecap="round" />
          <path d="M52 51.5C55 50 60 49 64 51" stroke="#102A43" strokeWidth="1" strokeLinecap="round" />
          <path d="M52 56.5C55 55 60 54 64 56" stroke="#102A43" strokeWidth="1" strokeLinecap="round" />
          {/* Ribbon with ESTD 2014 */}
          <rect x="27" y="70" width="46" height="11" rx="2" fill="#C6A15B" />
          <text
            x="50"
            y="78.5"
            textAnchor="middle"
            fill="#102A43"
            fontSize="7"
            fontWeight="bold"
            letterSpacing="0.8"
            fontFamily="sans-serif"
          >
            ESTD 2014
          </text>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-serif-title font-bold tracking-tight uppercase leading-tight ${
                size === "lg" ? "text-xl sm:text-2xl" : size === "sm" ? "text-sm sm:text-base" : "text-base sm:text-lg"
              } ${isLight ? "text-[#102A43]" : "text-white"}`}
            >
              Sukhram Singh
            </span>
          </div>
          <span
            className={`font-sans font-semibold tracking-wider uppercase text-[10px] sm:text-xs text-[#C6A15B] leading-none mt-0.5`}
          >
            Modern Public School
          </span>
          <span
            className={`text-[9px] sm:text-[10px] font-medium tracking-normal mt-0.5 ${
              isLight ? "text-slate-600" : "text-slate-300"
            }`}
          >
            Madhupur, Sonbhadra • Sample Design Concept
          </span>
        </div>
      )}
    </Link>
  );
}

