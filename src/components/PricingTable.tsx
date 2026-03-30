"use client";

import { useState } from "react";
import { Check, Star, PlayCircle, Clock, Share2, ChevronRight, Bookmark, MessageSquare, Globe, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface TierData {
  name: string;
  stars: number;
  color: string;
  price5: string;
  price10: string;
  price15: string;
  price30Original: string;
  price30Discounted: string;
  pushPrice: string;
  titleColor: string;
  size: string;
  autoApprove: boolean;
  extraDays: boolean;
  showPhone: boolean;
}

export default function PricingTable() {
  const tiers: TierData[] = [
    {
      name: "VIP Nổi Bật",
      stars: 5,
      color: "bg-rose-500",
      price5: "351.000đ",
      price10: "702.000đ",
      price15: "1.053.000đ",
      price30Original: "2.106.000đ",
      price30Discounted: "1.684.800đ",
      pushPrice: "5.400đ",
      titleColor: "ĐỎ RỰC, IN HOA",
      size: "MAX SIZE",
      autoApprove: true,
      extraDays: true,
      showPhone: true,
    },
    {
      name: "Tin VIP 1",
      stars: 4,
      color: "bg-pink-500",
      price5: "210.600đ",
      price10: "421.200đ",
      price15: "631.800đ",
      price30Original: "1.263.600đ",
      price30Discounted: "1.010.880đ",
      pushPrice: "3.240đ",
      titleColor: "HỒNG SEN, IN HOA",
      size: "LARGE",
      autoApprove: true,
      extraDays: true,
      showPhone: true,
    },
    {
      name: "Tin VIP 2",
      stars: 3,
      color: "bg-orange-500",
      price5: "140.400đ",
      price10: "280.800đ",
      price15: "421.200đ",
      price30Original: "842.400đ",
      price30Discounted: "673.920đ",
      pushPrice: "2.160đ",
      titleColor: "CAM CHÁY, IN HOA",
      size: "MEDIUM",
      autoApprove: true,
      extraDays: true,
      showPhone: false,
    },
    {
      name: "Tin VIP 3",
      stars: 2,
      color: "bg-blue-500",
      price5: "70.200đ",
      price10: "140.400đ",
      price15: "210.600đ",
      price30Original: "421.200đ",
      price30Discounted: "336.960đ",
      pushPrice: "2.160đ",
      titleColor: "XANH BIỂN, IN HOA",
      size: "SMALL-MID",
      autoApprove: true,
      extraDays: true,
      showPhone: false,
    },
    {
      name: "Tin thường",
      stars: 0,
      color: "bg-slate-400",
      price5: "12.420đ",
      price10: "24.840đ",
      price15: "37.260đ",
      price30Original: "74.520đ",
      price30Discounted: "59.400đ",
      pushPrice: "2.160đ",
      titleColor: "Mặc định",
      size: "REGULAR",
      autoApprove: false,
      extraDays: false,
      showPhone: false,
    },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {tiers.map((tier, idx) => (
          <div 
            key={idx} 
            className={cn(
              "group relative bg-white rounded-[40px] border border-slate-100 p-8 pt-12 shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 hover:-translate-y-2 flex flex-col overflow-hidden",
              idx === 0 && "border-rose-200 ring-4 ring-rose-500/5",
              idx === 2 && "border-orange-200 ring-4 ring-orange-500/5"
            )}
          >
             {/* Header Decorative Element */}
             <div className={cn("absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1.5 rounded-b-xl opacity-20 group-hover:opacity-100 transition-opacity", tier.color)} />
             
             {idx === 0 && (
               <div className="absolute top-8 -right-8 bg-rose-500 text-white text-[10px] font-black px-10 py-1 rotate-45 uppercase tracking-widest shadow-lg">HOT</div>
             )}
             
             {idx === 2 && (
               <div className="absolute top-10 right-4">
                  <span className="bg-orange-500 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg shadow-orange-200">Phổ biến nhất</span>
               </div>
             )}
             
             <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-[24px] bg-slate-50 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-sm">
                   {idx === 0 ? <Star className="w-8 h-8 fill-rose-500 text-rose-500" /> : idx === 4 ? <Clock className="w-8 h-8 text-slate-300" /> : <Star className={cn("w-8 h-8", tier.color.replace('bg-', 'text-'))} />}
                </div>
                <h3 className="text-[18px] font-black text-slate-800 uppercase tracking-tighter mb-2 font-outfit">{tier.name}</h3>
                <div className="flex justify-center gap-0.5">
                   {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={cn("w-3 h-3", i < tier.stars ? "fill-amber-400 text-amber-400" : "text-slate-100")} />
                   ))}
                </div>
             </div>

             <div className="space-y-6 flex-1">
                <div className="text-center pb-6 border-b border-slate-50 relative">
                   <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Giá thấp nhất</p>
                   <p className="text-3xl font-black text-slate-900 font-outfit leading-none mb-1">{tier.price5}</p>
                   <p className="text-[12px] font-bold text-slate-400">/ 5 ngày</p>
                </div>

                <div className="space-y-4">
                   {[
                     { label: "Màu tiêu đề", value: tier.titleColor, color: idx === 0 ? "text-rose-500" : idx === 1 ? "text-pink-500" : idx === 2 ? "text-orange-500" : idx === 3 ? "text-blue-500" : "text-slate-400" },
                     { label: "Kích thước", value: tier.size },
                     { label: "Tự động duyệt", status: tier.autoApprove },
                     { label: "Đẩy tin tự động", value: tier.pushPrice },
                     { label: "Liên hệ nhanh", status: tier.showPhone },
                   ].map((item, i) => (
                     <div key={i} className="flex items-center justify-between">
                        <span className="text-[13px] font-bold text-slate-500">{item.label}</span>
                        {item.status !== undefined ? (
                           item.status ? <Check className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 rounded-full border border-slate-200" />
                        ) : (
                           <span className={cn("text-[11px] font-black uppercase tracking-tight", item.color || "text-slate-800")}>{item.value}</span>
                        )}
                     </div>
                   ))}
                </div>
             </div>

             <div className="mt-10">
                <button className={cn(
                  "w-full py-5 rounded-2xl font-black text-[12px] uppercase tracking-widest transition-all active:scale-95 shadow-xl",
                  idx === 0 ? "bg-slate-900 text-white shadow-slate-200 hover:bg-black" : 
                  idx === 2 ? "bg-orange-500 text-white shadow-orange-100 hover:bg-orange-600" :
                  "bg-slate-50 text-slate-500 hover:bg-slate-100"
                )}>
                   Bắt đầu đăng tin
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
