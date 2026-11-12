import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: "dark" | "light";
}

export default function Breadcrumb({ items, variant = "dark" }: BreadcrumbProps) {
  const isDark = variant === "dark";

  return (
    <nav aria-label="Breadcrumb" className="flex items-center text-xs">
      <ol className="flex items-center flex-wrap gap-1.5">
        <li>
          <Link
            href="/"
            className={`flex items-center gap-1 transition-colors ${
              isDark ? "text-slate-300 hover:text-white" : "text-slate-500 hover:text-[#102A43]"
            }`}
          >
            <Home className="w-3.5 h-3.5 text-[#C6A15B]" />
            <span className="sr-only">Home</span>
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <ChevronRight
                className={`w-3.5 h-3.5 shrink-0 ${
                  isDark ? "text-slate-400" : "text-slate-400"
                }`}
              />
              {isLast || !item.href ? (
                <span
                  className={`font-semibold truncate max-w-xs ${
                    isDark ? "text-[#C6A15B]" : "text-[#102A43]"
                  }`}
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors truncate max-w-xs ${
                    isDark
                      ? "text-slate-300 hover:text-white"
                      : "text-slate-600 hover:text-[#102A43]"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

