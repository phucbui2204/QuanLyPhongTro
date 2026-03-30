"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface VIPIllustrationProps {
  title: string;
  stars: number;
  description: string;
  color: string;
}

export default function VIPIllustration({
  title,
  stars,
  description,
  color
}: VIPIllustrationProps) {
  return (
    <div className="py-16 border-t border-slate-100 first:border-t-0">
      <div className="max-w-4xl mx-auto text-center mb-12 px-4">
        <h2 className="text-[28px] font-bold text-slate-800 mb-4 font-outfit flex items-center justify-center gap-3">
          {title}
          <div className="flex gap-0.5">
            {Array.from({ length: Math.max(0, stars) }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#ffd43b] text-[#ffd43b]" />
            ))}
          </div>
        </h2>
        <p className="text-[15px] text-slate-500 leading-relaxed">
          <span className={cn("font-bold uppercase", color)}>{title.toUpperCase()}</span>{description}
        </p>
      </div>

      <div className="relative max-w-5xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-end justify-center gap-8 lg:gap-0">
          {/* MacBook Mockup */}
          <div className="relative w-full lg:w-[70%] z-10 group">
             <div className="relative aspect-[16/10] bg-slate-800 rounded-t-[30px] p-[8px] border-[12px] border-slate-900 shadow-2xl overflow-hidden">
                <div className="w-full h-full bg-white rounded-sm overflow-hidden relative">
                   {/* Mock UI Content */}
                   <div className="p-4 bg-[#f8f9fa] border-b flex justify-between items-center">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                      <div className="w-1/2 h-5 bg-white border rounded"></div>
                   </div>
                   <div className="p-6">
                      <div className="flex justify-between mb-8">
                         <div className="w-32 h-8 bg-blue-100 rounded"></div>
                         <div className="flex gap-2">
                            <div className="w-20 h-8 bg-slate-100 rounded"></div>
                            <div className="w-20 h-8 bg-slate-100 rounded"></div>
                         </div>
                      </div>
                      <div className="flex gap-6">
                         <div className="flex-1 space-y-4">
                            <div className={cn("h-6 rounded w-3/4", color === "text-[#e13427]" ? "bg-red-500" : color === "text-[#de2898]" ? "bg-pink-500" : color === "text-[#f60]" ? "bg-orange-500" : "bg-blue-500")}></div>
                            <div className="h-4 bg-slate-100 rounded w-full"></div>
                            <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                            <div className="grid grid-cols-4 gap-2 pt-4">
                               <div className="aspect-square bg-slate-200 rounded"></div>
                               <div className="aspect-square bg-slate-200 rounded"></div>
                               <div className="aspect-square bg-slate-200 rounded"></div>
                               <div className="aspect-square bg-slate-200 rounded"></div>
                            </div>
                         </div>
                         <div className="w-[200px] h-[300px] bg-slate-50 rounded border border-slate-100 p-4 space-y-3">
                            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                            <div className="h-3 bg-slate-100 rounded w-full"></div>
                            <div className="h-3 bg-slate-100 rounded w-full"></div>
                            <div className="h-10 bg-blue-500 rounded mt-auto"></div>
                         </div>
                      </div>
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none"></div>
                </div>
             </div>
             <div className="h-[20px] bg-slate-900 w-[110%] -ml-[5%] rounded-b-xl relative z-20"></div>
          </div>

          {/* iPhone Mockup */}
          <div className="relative w-[280px] -ml-20 lg:-ml-32 mb-4 z-20 transition-transform group-hover:-translate-y-2">
             <div className="relative aspect-[9/19] bg-slate-900 rounded-[40px] p-[10px] border-[8px] border-slate-800 shadow-2xl overflow-hidden ring-4 ring-slate-900/10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-slate-800 rounded-b-3xl z-30 flex items-center justify-center gap-4">
                   <div className="w-10 h-1 bg-slate-700/50 rounded-full"></div>
                </div>
                <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative">
                   <div className="pt-10 p-4 bg-[#f8f9fa] border-b">
                      <div className="flex justify-between items-center mb-4">
                         <div className="w-12 h-6 bg-blue-100/50 rounded"></div>
                         <div className="w-24 h-6 bg-slate-100 rounded-full"></div>
                      </div>
                   </div>
                   <div className="p-4 space-y-4">
                      <div className={cn("h-4 rounded w-full", color === "text-[#e13427]" ? "bg-red-500/80" : color === "text-[#de2898]" ? "bg-pink-500/80" : color === "text-[#f60]" ? "bg-orange-500/80" : "bg-blue-500/80")}></div>
                      <div className="grid grid-cols-2 gap-2">
                         <div className="aspect-square bg-slate-100 rounded"></div>
                         <div className="aspect-square bg-slate-100 rounded"></div>
                      </div>
                      <div className="space-y-2">
                         <div className="h-3 bg-slate-50 rounded w-full"></div>
                         <div className="h-3 bg-slate-50 rounded w-3/4"></div>
                         <div className="h-8 bg-blue-500 rounded-lg mt-4"></div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
