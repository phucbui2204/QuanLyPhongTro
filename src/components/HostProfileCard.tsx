"use client";

import { UserCheck, MessageCircle, Calendar, List, ChevronRight, Verified } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HostStats {
  joinTime: string;
  responseRate: string;
  totalListings: number;
  verified: boolean;
}

interface HostProfileCardProps {
  name: string;
  stats?: HostStats;
}

export default function HostProfileCard({ 
  name, 
  stats = { joinTime: "1 năm", responseRate: "90%", totalListings: 1, verified: false } 
}: HostProfileCardProps) {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-[18px] font-black text-slate-800 font-outfit uppercase tracking-tight flex items-center gap-2">
          <div className="w-1.5 h-6 bg-blue-500 rounded-full" />
          Thông tin chủ nhà
        </h3>
        {stats.verified && (
          <div className="flex items-center gap-1 text-[11px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase italic tracking-tighter border border-blue-100">
            <Verified className="w-3.5 h-3.5 fill-blue-600 text-white" /> Đối tác xác thực
          </div>
        )}
      </div>

      <div className="flex items-center gap-5 mb-10 pb-10 border-b border-slate-50">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-white shadow-xl overflow-hidden shadow-slate-200/50">
             <div className="w-full h-full flex items-center justify-center text-3xl font-black text-slate-300">
               {name.charAt(0)}
             </div>
          </div>
          {stats.verified && (
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-md">
              <UserCheck className="w-5 h-5 text-emerald-500" />
            </div>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-[20px] font-black text-slate-800 leading-tight mb-1">{name}</span>
          <span className="text-[13px] text-slate-400 font-bold uppercase tracking-tighter italic">Chính chủ cho thuê</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-10">
        {[
          { label: "Tham gia", value: stats.joinTime, icon: Calendar, color: "text-blue-500" },
          { label: "Phản hồi", value: stats.responseRate, icon: MessageCircle, color: "text-emerald-500" },
          { label: "Tin đang đăng", value: `${stats.totalListings} tin`, icon: List, color: "text-amber-500" },
          { label: "Xác minh", value: stats.verified ? "Đã xác thực" : "Chưa xác thực", icon: UserCheck, color: "text-purple-500" },
        ].map((stat, idx) => (
          <div key={idx} className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
              <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} /> {stat.label}
            </div>
            <span className="text-[14px] font-black text-slate-700">{stat.value}</span>
          </div>
        ))}
      </div>

      <Link 
        href="#" 
        className="w-full h-14 bg-slate-900 hover:bg-black text-white rounded-2xl flex items-center justify-center gap-2 text-[14px] font-black transition-all hover:shadow-xl active:scale-[0.98] group uppercase tracking-widest shadow-lg shadow-slate-200"
      >
        Xem tất cả tin đăng <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
