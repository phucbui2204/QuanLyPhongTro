"use client";

import { Phone, MessageSquare, Calendar } from "lucide-react";

interface StickyMobileContactProps {
  phone: string;
  onBookingOpen?: () => void;
}

export default function StickyMobileContact({ phone, onBookingOpen }: StickyMobileContactProps) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/80 backdrop-blur-xl border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-3">
        <button 
          onClick={onBookingOpen}
          className="flex-1 h-14 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-2xl flex items-center justify-center gap-2 text-[14px] font-black transition-all active:scale-95"
        >
          <Calendar className="w-5 h-5" /> Đặt lịch
        </button>
        
        <button className="flex-1 h-14 bg-[#0056b3] text-white rounded-2xl flex items-center justify-center gap-2 text-[14px] font-black transition-all active:scale-95 shadow-lg shadow-blue-100">
           <MessageSquare className="w-5 h-5 fill-white" /> Nhắn tin
        </button>

        <a 
          href={`tel:${phone}`}
          className="flex-1 h-14 bg-[#16c784] text-white rounded-2xl flex items-center justify-center gap-2 text-[14px] font-black transition-all active:scale-95 shadow-lg shadow-emerald-100"
        >
          <Phone className="w-5 h-5 fill-white" /> Gọi điện
        </a>
      </div>
    </div>
  );
}
