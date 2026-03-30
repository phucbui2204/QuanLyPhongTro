"use client";

import { Phone, MessageSquare, Heart, Share2, Info, Star, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import BookingModal from "./BookingModal";

interface ListingContactSidebarProps {
  agentName: string;
  isOnline?: boolean;
  phone: string;
  onBookingOpen?: () => void;
}

export default function ListingContactSidebar({ 
  agentName, 
  isOnline = true, 
  phone,
  onBookingOpen
}: ListingContactSidebarProps) {
  const [showPhone, setShowPhone] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="space-y-6 sticky top-24">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6 text-center">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden relative">
               <Image 
                 src="/images/avatars/agent-1.png" 
                 alt={agentName}
                 fill
                 className="object-cover"
               />
            </div>
            {/* Online status badge */}
            <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-md">
               <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse"></div>
            </div>
          </div>
          
          <h4 className="text-[18px] font-black text-slate-800 mb-1 leading-tight">{agentName}</h4>
          
          <div className="flex items-center gap-1 mb-4">
             {[1, 2, 3, 4, 5].map(i => (
               <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
             ))}
             <span className="text-[12px] font-bold text-slate-400 ml-1">5.0</span>
          </div>

          <p className="text-[12px] text-emerald-600 font-bold flex items-center gap-1.5 mb-8 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
             Đang hoạt động
          </p>
          
          <div className="w-full space-y-3.5">
             <button 
               onClick={() => setShowPhone(true)}
               className="w-full py-4 bg-[#16c784] hover:bg-[#13ae73] text-white rounded-xl flex flex-col items-center justify-center transition-all active:scale-95 shadow-lg shadow-emerald-200 group overflow-hidden"
             >
                <div className={cn("flex items-center gap-3 font-black text-[20px] transition-all duration-300", showPhone ? "-translate-y-12 opacity-0" : "translate-y-0 opacity-100")}>
                   <Phone className="w-6 h-6 fill-white group-hover:rotate-12 transition-transform" />
                   Bấm để hiện số
                </div>
                <div className={cn("absolute flex items-center gap-3 font-black text-[22px] transition-all duration-300", showPhone ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0")}>
                   <Phone className="w-6 h-6 fill-white" />
                   {phone}
                </div>
             </button>
             <button className="w-full py-3.5 bg-[#0056b3] text-white hover:bg-[#004494] rounded-xl flex items-center justify-center gap-3 font-bold text-[16px] transition-all active:scale-95 shadow-md">
                <MessageSquare className="w-5 h-5 fill-white" />
                Nhắn tin ngay
             </button>
             <button 
               onClick={onBookingOpen}
               className="w-full py-3.5 bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white rounded-xl flex items-center justify-center gap-3 font-black text-[15px] transition-all active:scale-95"
             >
                <CalendarDays className="w-5 h-5" />
                Hẹn lịch xem phòng
             </button>
             <button 
               onClick={() => setIsSaved(!isSaved)}
               className={cn(
                 "w-full py-3.5 border rounded-xl flex items-center justify-center gap-3 font-bold text-[15px] transition-all active:scale-95",
                 isSaved ? "bg-rose-50 border-rose-200 text-rose-500 shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
               )}
             >
                <Heart className={cn("w-5 h-5 transition-all", isSaved ? "fill-rose-500 scale-110" : "fill-transparent")} />
                {isSaved ? "Đã lưu tin này" : "Lưu tin đăng"}
             </button>
          </div>

          <div className="flex items-center justify-center gap-6 w-full mt-8 pt-6 border-t border-slate-100">
             <button className="flex items-center gap-2 text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors">
                <Share2 className="w-4 h-4" /> Chia sẻ
             </button>
             <div className="w-px h-4 bg-slate-200"></div>
             <button className="flex items-center gap-2 text-[13px] font-bold text-slate-400 hover:text-rose-500 transition-colors">
                <Info className="w-4 h-4" /> Báo xấu
             </button>
          </div>
        </div>
      </div>

      {/* Tin đăng nổi bật widget */}
      <div className="bg-gradient-to-br from-[#eefbff] to-white rounded-2xl border border-blue-100 p-6 shadow-sm shadow-blue-50/50">
         <h4 className="text-[16px] font-black text-slate-800 mb-5 font-outfit uppercase tracking-tight flex items-center gap-2">
            <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
            Tin đăng cùng khu vực
         </h4>
         <div className="space-y-5">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-4 group cursor-pointer border-b border-blue-50/50 pb-5 last:border-0 last:pb-0">
                 <div className="w-20 h-20 bg-slate-200 rounded-xl shrink-0 overflow-hidden relative shadow-sm transition-transform group-hover:scale-105">
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400 font-bold italic">IMG</div>
                 </div>
                 <div className="flex-1 min-w-0">
                    <h5 className="text-[13px] font-bold text-[#0056b3] line-clamp-2 leading-tight group-hover:text-blue-700 transition-colors uppercase mb-1.5">
                      Cho thuê nhà nguyên căn 1 trệt 1 lầu, quận 12
                    </h5>
                    <div className="flex items-center justify-between gap-2 mt-auto">
                       <span className="text-[14px] font-black text-[#16c784] truncate">5.5tr/tháng</span>
                    </div>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
