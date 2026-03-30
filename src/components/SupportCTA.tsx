"use client";

import { Star, MessageSquare, Phone, Edit3 } from "lucide-react";
import Image from "next/image";

export default function SupportCTA() {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="container">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/50 text-center relative overflow-hidden">
          <div className="flex flex-col items-center">
            {/* Support Agent Illustration mockup */}
            <div className="w-32 h-32 mb-8 relative">
              <div className="w-full h-full rounded-full bg-[#f8f9fa] border-8 border-white shadow-inner flex items-center justify-center overflow-hidden">
                <div className="w-24 h-36 bg-[#ff7b7b] rounded-t-full mt-6"></div>
                <div className="absolute top-8 w-14 h-14 bg-[#ffcc92] rounded-full border-4 border-white"></div>
                {/* Simulated Headset */}
                <div className="absolute top-6 w-16 h-10 border-t-4 border-slate-700 rounded-full"></div>
                <div className="absolute top-14 left-6 w-3 h-4 bg-slate-800 rounded-sm"></div>
              </div>
              <div className="absolute -top-2 -right-2 bg-white p-2 rounded-full border border-slate-50 shadow-md">
                <div className="w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center">
                   <div className="w-3 h-3 border-2 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-black text-slate-800 mb-3 font-outfit uppercase tracking-tight">Hỗ trợ chủ nhà đăng tin</h3>
            <p className="text-[15px] text-slate-500 mb-10 max-w-md font-medium">Nếu bạn cần hỗ trợ đăng tin, vui lòng liên hệ số điện thoại bên dưới:</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
              <button className="flex items-center justify-center gap-3 px-8 py-4 bg-[#f60] hover:bg-[#e50] text-white rounded-xl font-black text-[15px] shadow-lg shadow-orange-200 transition-all active:scale-95 uppercase tracking-wide">
                ĐT: 0909316890
              </button>
              <button className="flex items-center justify-center gap-3 px-8 py-4 bg-[#007bff] hover:bg-[#0069d9] text-white rounded-xl font-black text-[15px] shadow-lg shadow-blue-200 transition-all active:scale-95 uppercase tracking-wide">
                Zalo: 0909316890
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-50 w-full text-center">
              <p className="text-[12px] font-black text-slate-400 uppercase tracking-widest mb-4">Hỗ trợ ngoài giờ</p>
              <button className="inline-flex items-center gap-3 px-10 py-3 bg-[#007bff] hover:bg-[#0069d9] text-white rounded-full font-bold text-[14px] shadow-md transition-all active:scale-95">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                Zalo: Phongtro123
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
