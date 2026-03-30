"use client";

import { Phone, MessageSquare, Headphones } from "lucide-react";
import Image from "next/image";

export default function PostAdSupport() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl overflow-hidden shadow-2xl shadow-blue-200 mt-12 relative group">
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-white/20 transition-colors" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
      
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 px-8 py-12 lg:p-16 relative z-10">
        {/* Illustration Area */}
        <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center shrink-0">
          <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10 w-full h-full transform hover:scale-105 transition-transform duration-500">
             <Image 
               src="/images/listing/support-illustration.png"
               alt="Customer Support"
               fill
               className="object-contain drop-shadow-2xl"
             />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 text-center lg:text-left space-y-8">
          <div className="space-y-4">
             <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[13px] font-bold uppercase tracking-widest">
                <Headphones className="w-4 h-4" /> 
                Hỗ trợ 24/7
             </div>
             <h2 className="text-[32px] lg:text-[40px] font-black text-white font-outfit uppercase tracking-tight leading-[1.1] drop-shadow-sm">
                Bạn cần hỗ trợ <br /> <span className="text-blue-200 underline decoration-blue-300/30 underline-offset-8">đăng tin cho thuê?</span>
             </h2>
             <p className="text-[16px] lg:text-[18px] text-blue-50 font-medium max-w-[500px] leading-relaxed opacity-90">
                Đội ngũ chuyên viên của chúng tôi luôn sẵn sàng hỗ trợ bạn đăng tin nhanh chóng và hiệu quả nhất.
             </p>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
             <button className="px-8 py-4 bg-[#f60] hover:bg-[#ff7b25] text-white rounded-2xl flex items-center gap-3 font-black text-[18px] transition-all hover:-translate-y-1 active:scale-95 shadow-xl shadow-orange-900/20 uppercase">
                <Phone className="w-6 h-6 fill-white" />
                0909 316 890
             </button>
             <button className="px-8 py-4 bg-white hover:bg-blue-50 text-blue-600 rounded-2xl flex items-center gap-3 font-black text-[18px] transition-all hover:-translate-y-1 active:scale-95 shadow-xl shadow-blue-900/10 uppercase">
                <MessageSquare className="w-6 h-6 fill-blue-600" />
                Nhắn Zalo
             </button>
          </div>

          <div className="flex flex-col items-center lg:items-start opacity-70 border-t border-white/10 pt-8 mt-4">
             <span className="text-[13px] text-blue-200 font-bold uppercase mb-4 tracking-[0.2em]">Hỗ trợ ngoài giờ hành chính</span>
             <div className="flex items-center gap-6">
                <div className="flex -space-x-3">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-blue-600 bg-blue-500 overflow-hidden shadow-lg shadow-black/20" />
                   ))}
                </div>
                <p className="text-white text-[14px] font-bold">Zalo: <span className="underline cursor-pointer hover:text-blue-200">Phongtro123</span></p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
