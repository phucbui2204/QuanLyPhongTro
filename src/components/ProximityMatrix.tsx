"use client";

import { GraduationCap, Ambulance, ShoppingCart, Bus, Footprints, Bike } from "lucide-react";

interface POI {
  name: string;
  distance: string;
  time: string;
  category: 'education' | 'health' | 'market' | 'transport';
}

interface ProximityMatrixProps {
  poiList?: POI[];
}

const CATEGORY_MAP = {
  education: { label: "Giáo dục", icon: GraduationCap, color: "text-blue-500", bg: "bg-blue-50" },
  health: { label: "Y tế", icon: Ambulance, color: "text-rose-500", bg: "bg-rose-50" },
  market: { label: "Mua sắm", icon: ShoppingCart, color: "text-emerald-500", bg: "bg-emerald-50" },
  transport: { label: "Giao thông", icon: Bus, color: "text-amber-500", bg: "bg-amber-50" },
};

export default function ProximityMatrix({ poiList = [] }: ProximityMatrixProps) {
  if (!poiList || poiList.length === 0) return null;

  return (
    <div className="bg-white rounded-[32px] border border-slate-100 p-8 sm:p-10 shadow-sm relative overflow-hidden">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-[22px] font-black text-slate-800 font-outfit uppercase tracking-tight flex items-center gap-2">
            <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
            Tiện ích ngoại khu
          </h3>
          <p className="text-[13px] text-slate-400 font-bold mt-1 uppercase tracking-widest italic">Vị trí thông minh - Sống tiện nghi</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {poiList.map((poi, idx) => {
          const cat = CATEGORY_MAP[poi.category];
          const Icon = cat.icon;
          const isWalking = poi.time.includes("bộ");

          return (
            <div key={idx} className="group p-5 rounded-2xl border border-slate-50 bg-slate-50/30 hover:bg-white hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${cat.bg} ${cat.color} group-hover:scale-110 transition-transform shadow-sm`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[12px] font-black text-slate-400 uppercase tracking-tighter mb-0.5">{cat.label}</span>
                <span className="text-[16px] font-black text-slate-700 truncate mb-2">{poi.name}</span>
                
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-100 italic">
                      {isWalking ? <Footprints className="w-3.5 h-3.5 text-slate-400" /> : <Bike className="w-3.5 h-3.5 text-slate-400" />}
                      {poi.time}
                   </div>
                   <span className="text-[11px] font-black text-blue-600 uppercase tracking-widest">{poi.distance}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 p-5 bg-gradient-to-r from-blue-50 to-transparent rounded-2xl border-l-4 border-blue-500">
         <p className="text-[13px] text-slate-600 leading-relaxed font-bold italic">
            "Phòng trọ có vị trí đắc địa, giúp bạn tiết kiệm trung bình 15-20 phút di chuyển mỗi ngày đến các địa điểm học tập và làm việc chính."
         </p>
      </div>
    </div>
  );
}
