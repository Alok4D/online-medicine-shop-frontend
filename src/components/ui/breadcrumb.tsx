"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav
      className={cn(
        "flex items-center gap-2 sm:text-sm text-xs text-gray-600 flex-wrap",
        className
      )}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const isActive = isLast || !item.href;

        return (
          <div key={index} className="flex items-center gap-2">
            {index > 0 && (
              <ChevronRight className="h-4 w-4 text-gray-500 shrink-0" />
            )}
            {isActive ? (
              <span
                className={cn(
                  isLast ? "text-gray-700 font-medium" : "text-gray-600",
                  "whitespace-nowrap"
                )}
              >
                {item.label}
              </span>
            ) : item.href ? (
              <Link
                href={item.href}
                className="text-gray-600 hover:text-[#006CF9] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-600 whitespace-nowrap">{item.label}</span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
