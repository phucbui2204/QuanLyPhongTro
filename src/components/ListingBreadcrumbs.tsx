"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ListingBreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function ListingBreadcrumbs({ items }: ListingBreadcrumbsProps) {
  return (
    <nav className="flex mb-6 overflow-x-auto pb-2 no-scrollbar" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-[13px] font-medium whitespace-nowrap">
        <li>
          <Link href="/" className="text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-1.5">
            <Home className="w-3.5 h-3.5" />
            <span>Trang chủ</span>
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center space-x-2">
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
            {item.href ? (
              <Link href={item.href} className="text-slate-400 hover:text-blue-600 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-600 font-bold">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
