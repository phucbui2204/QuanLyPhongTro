"use client";

import { MapPin, Maximize2, GraduationCap, Stethoscope, ShoppingCart, TreePine, Navigation } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const NEARBY_PLACES = [
  { name: "Đại học Công nghiệp", distance: "1.2 km", icon: GraduationCap, color: "text-blue-500", bg: "bg-blue-50" },
  { name: "Bệnh viện Quận 12", distance: "800 m", icon: Stethoscope, color: "text-rose-500", bg: "bg-rose-50" },
  { name: "Siêu thị Co.op Mart", distance: "500 m", icon: ShoppingCart, color: "text-emerald-500", bg: "bg-emerald-50" },
  { name: "Công viên Thạnh Lộc", distance: "300 m", icon: TreePine, color: "text-green-500", bg: "bg-green-50" },
];

export default function ListingMap({ address }: { address: string }) {
  const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
         <h2 className="text-[20px] font-black text-slate-800 font-outfit uppercase tracking-tight">Vị trí & bản đồ</h2>
         <div className="flex items-center gap-4">
            <button className="text-[14px] font-bold text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-2 transition-colors">
               Xem bản đồ lớn <Maximize2 className="w-4 h-4" />
            </button>
            <a 
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[12px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black transition-all shadow-lg shadow-slate-200"
            >
               <Navigation className="w-4 h-4" /> Chỉ đường
            </a>
         </div>
      </div>
      
      <div className="relative aspect-video rounded-[32px] bg-slate-100 border border-slate-200 overflow-hidden group shadow-2xl shadow-slate-100">
         {/* Simulated Map View */}
         <div className="absolute inset-0">
            <Image 
              src="/images/listing/map-placeholder.png"
              alt="Map view"
              fill
              className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/5 pointer-events-none" />
         </div>

         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center">
               <div className="relative animate-bounce">
                  <MapPin className="w-12 h-12 text-rose-500 fill-white stroke-[2.5]" />
                  <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-white px-5 py-2.5 rounded-xl shadow-2xl border border-slate-100 whitespace-nowrap">
                     <p className="text-[13px] font-black text-slate-800 tracking-tight">{address.split(',')[0]}</p>
                     <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white"></div>
                  </div>
               </div>
               <div className="w-4 h-1.5 bg-black/20 rounded-full blur-[2px] mt-1 shrink-0" />
            </div>
         </div>
         
         <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl shadow-xl border border-white/50 text-[11px] text-slate-500 font-bold uppercase tracking-widest">
            Google Maps Preview
         </div>
      </div>

      {/* Nearby POIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
         {NEARBY_PLACES.map((place, i) => (
           <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform", place.bg, place.color)}>
                 <place.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                 <h4 className="text-[13px] font-black text-slate-800 truncate leading-tight uppercase tracking-tighter">{place.name}</h4>
                 <p className="text-[12px] font-bold text-slate-400">{place.distance}</p>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
