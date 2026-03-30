"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface BlogCardProps {
  image?: string;
  category: string;
  title: string;
  excerpt: string;
  overlayText?: string;
  className?: string;
}

export default function BlogCard({
  image,
  category,
  title,
  excerpt,
  overlayText,
  className
}: BlogCardProps) {
  return (
    <div className={cn("flex flex-col bg-white rounded-[32px] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 group cursor-pointer h-full", className)}>
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {image ? (
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-50">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-3">
                <span className="text-2xl font-black text-[#f60]/20">P</span>
             </div>
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Phongtro123</span>
          </div>
        )}

        {/* Category Badge on Image */}
        <div className="absolute top-4 left-4">
           <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-black text-slate-800 uppercase tracking-widest shadow-sm">
              {category}
           </span>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h2 className="text-[18px] font-black text-slate-800 leading-tight mb-3 group-hover:text-blue-600 transition-colors font-outfit line-clamp-2">
          {title}
        </h2>
        <p className="text-[13px] text-slate-400 leading-relaxed font-medium line-clamp-3 mb-6 opacity-80 group-hover:opacity-100 transition-opacity">
          {excerpt}
        </p>
        
        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
           <span className="text-[11px] font-bold text-slate-300 uppercase tracking-widest">29/03/2026</span>
           <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-[#f60] group-hover:text-white transition-all">
              <ChevronRight className="w-4 h-4" />
           </div>
        </div>
      </div>
    </div>
  );
}
