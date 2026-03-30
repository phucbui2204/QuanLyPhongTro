"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbsProps {
  items: {
    label: string;
    href?: string;
  }[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center gap-2 text-[13px] text-slate-400 font-medium py-4">
      <Link href="/" className="flex items-center gap-1 hover:text-[#f60] transition-colors">
        <Home className="w-3.5 h-3.5" />
        <span>Trang chủ</span>
      </Link>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          {item.href ? (
            <Link href={item.href} className="hover:text-[#f60] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-600 font-bold">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
