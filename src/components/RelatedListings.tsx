"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Camera, MapPin } from "lucide-react";

interface RelatedListingItem {
  title: string;
  price: string;
  location: string;
  time: string;
  slug: string;
  image?: string;
}

export default function RelatedListings({ title, listings }: { title: string, listings: RelatedListingItem[] }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-100 pb-5">
         <div className="flex items-center gap-3">
            <div className="w-2.5 h-7 bg-blue-600 rounded-full" />
            <h2 className="text-[22px] font-black text-slate-800 font-outfit uppercase tracking-tight">{title}</h2>
         </div>
         <div className="flex gap-2.5">
            <button className="w-11 h-11 rounded-2xl border border-slate-100 bg-white shadow-sm flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all hover:shadow-md active:scale-90">
               <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="w-11 h-11 rounded-2xl border border-slate-100 bg-white shadow-sm flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all hover:shadow-md active:scale-90">
               <ChevronRight className="w-6 h-6" />
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {listings.map((item, idx) => {
          const detailHref = `/listing/${item.slug || "test-listing"}`;
          const imageSrc = item.image || `/images/listing/room-${(idx % 3) + 1}.png`;
          
          return (
            <div 
              key={idx} 
              className="bg-white rounded-[24px] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:border-blue-100 transition-all group flex flex-col h-full relative"
            >
              <Link href={detailHref} className="aspect-[4/3] bg-slate-50 relative overflow-hidden shrink-0 block group/img">
                 <Image 
                   src={imageSrc} 
                   alt={item.title}
                   fill
                   className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                 />
                 <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-xl flex items-center gap-1.5 font-bold z-10 border border-white/10">
                    <Camera className="w-3.5 h-3.5" /> 12 ảnh
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </Link>

              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                 <Link href={detailHref} className="block group/title">
                   <h3 className="text-[15px] font-black text-[#0056b3] uppercase line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                     {item.title}
                   </h3>
                 </Link>
                 
                 <div className="space-y-3 pt-3 border-t border-slate-50">
                    <div className="flex items-center justify-between">
                       <span className="text-[18px] font-black text-[#16c784] font-outfit uppercase tracking-tight">{item.price}</span>
                       <span className="text-[11px] font-bold text-slate-400 uppercase italic opacity-70">{item.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[12px] text-slate-500 font-bold truncate italic">
                       <MapPin className="w-3.5 h-3.5 text-slate-300" />
                       {item.location}
                    </div>
                 </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
