"use client";

import { Star, Clock, MapPin, ShieldCheck, Eye, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface ListingHeaderInfoProps {
  title: string;
  price: string;
  area: string;
  postedTime: string;
  location: string;
  vipLevel?: number;
  views?: number;
}

export default function ListingHeaderInfo({
  title,
  price,
  area,
  postedTime,
  location,
  vipLevel = 2,
  views = 1248
}: ListingHeaderInfoProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl opacity-60" />

        {/* VIP Badge & Title */}
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
             <div className="flex gap-1 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm">
                {[1,2,3].map(s => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
             </div>
             <span className="bg-gradient-to-r from-[#f73859] to-[#f60] text-white text-[12px] font-black px-4 py-1.5 rounded-full shadow-lg shadow-orange-200 tracking-wider uppercase italic animate-pulse">
                TIN VIP 2
             </span>
             <div className="flex items-center gap-1.5 text-white bg-emerald-500 px-4 py-1.5 rounded-full border border-emerald-400 text-[11px] font-black uppercase tracking-widest shadow-lg shadow-emerald-100">
                <BadgeCheck className="w-4 h-4" /> Xác minh chính chủ
             </div>
             <div className="flex items-center gap-2 text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 text-[12px] font-bold">
                <Eye className="w-4 h-4 text-blue-400" /> {views.toLocaleString()} lượt xem
             </div>
          </div>
          
          <h1 className="text-[24px] sm:text-[32px] font-black text-[#f73859] leading-[1.2] uppercase tracking-tight drop-shadow-sm decoration-rose-100 decoration-8 underline-offset-[10px]">
            {title}
          </h1>
          
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[14px] bg-slate-50 w-fit px-4 py-2 rounded-xl border border-slate-100 italic">
             <MapPin className="w-4 h-4 text-slate-500" />
             {location}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-10 pt-10 border-t border-slate-100 relative z-10">
          <div className="flex flex-col gap-1 group">
            <span className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Mức giá thuê</span>
            <div className="flex items-baseline gap-1">
               <span className="text-[28px] font-black text-[#16c784] font-outfit uppercase tracking-tight group-hover:scale-105 transition-transform origin-left drop-shadow-sm">{price.split(' ')[0]}</span>
               <span className="text-[14px] font-bold text-[#16c784] uppercase opacity-70">triệu/tháng</span>
            </div>
          </div>
          <div className="flex flex-col gap-1 group">
            <span className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Diện tích</span>
            <div className="flex items-baseline gap-1">
               <span className="text-[28px] font-black text-slate-700 font-outfit uppercase tracking-tight group-hover:scale-105 transition-transform origin-left">{area.split(' ')[0]}</span>
               <span className="text-[14px] font-bold text-slate-500 uppercase opacity-70">m²</span>
            </div>
          </div>
          <div className="flex flex-col gap-1 group col-span-2 sm:col-span-1">
            <span className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Cập nhật tin</span>
            <span className="text-[15px] font-bold text-slate-600 flex items-center gap-2 h-[34px] bg-slate-50 px-4 rounded-xl border border-slate-100 w-fit">
               <Clock className="w-4 h-4 text-blue-500" />
               {postedTime}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
