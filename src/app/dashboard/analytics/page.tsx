"use client";

import { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  PhoneCall, 
  MessageSquare, 
  Eye, 
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Filter
} from "lucide-react";
import { cn } from "@/lib/utils";

const STATS = [
  { label: "Tổng lượt xem", value: "12,480", trend: "+12.5%", isUp: true, icon: Eye, color: "text-blue-500", bg: "bg-blue-50" },
  { label: "Lượt gọi điện", value: "452", trend: "+8.2%", isUp: true, icon: PhoneCall, color: "text-emerald-500", bg: "bg-emerald-50" },
  { label: "Tin nhắn mới", value: "128", trend: "-2.4%", isUp: false, icon: MessageSquare, color: "text-orange-500", bg: "bg-orange-50" },
  { label: "Tỉ lệ chốt", value: "18.5%", trend: "+1.2%", isUp: true, icon: Users, color: "text-purple-500", bg: "bg-purple-50" },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("7days");

  return (
    <div className="space-y-8">
      {/* Header & Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
         <div>
            <h2 className="text-3xl font-black text-slate-800 font-outfit uppercase tracking-tight">Phân tích hiệu quả</h2>
            <p className="text-[13px] text-slate-400 font-bold mt-1 uppercase tracking-widest">Theo dõi chỉ số tăng trưởng tin đăng của bạn</p>
         </div>
         <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-100 rounded-2xl text-[12px] font-black uppercase tracking-tight shadow-sm hover:border-slate-300 transition-all">
               <Filter className="w-4 h-4" /> Lọc tin đăng
            </button>
            <div className="relative group">
               <select 
                 value={timeRange}
                 onChange={(e) => setTimeRange(e.target.value)}
                 className="appearance-none pl-5 pr-12 py-3 bg-slate-900 text-white rounded-2xl text-[12px] font-black uppercase tracking-tight outline-none cursor-pointer hover:bg-black transition-all"
               >
                  <option value="7days">7 ngày qua</option>
                  <option value="30days">30 ngày qua</option>
                  <option value="90days">90 ngày qua</option>
               </select>
               <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
            </div>
         </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         {STATS.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200 transition-all group">
               <div className="flex items-center justify-between mb-6">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform", stat.bg, stat.color)}>
                     <stat.icon className="w-6 h-6" />
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 text-[11px] font-black px-2 py-1 rounded-full uppercase tracking-tighter",
                    stat.isUp ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                  )}>
                     {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                     {stat.trend}
                  </div>
               </div>
               <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
               <h4 className="text-3xl font-black text-slate-800 font-outfit">{stat.value}</h4>
            </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Main Chart Area (Mockup) */}
         <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-100 shadow-sm p-8">
            <div className="flex items-center justify-between mb-12">
               <div>
                  <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight font-outfit">Biểu đồ tương tác</h3>
                  <p className="text-[12px] text-slate-400 font-bold uppercase tracking-widest mt-1">Lượt xem vs Lượt gọi điện</p>
               </div>
               <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full bg-blue-500" />
                     <span className="text-[11px] font-black text-slate-400 uppercase tracking-tighter">Views</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full bg-emerald-500" />
                     <span className="text-[11px] font-black text-slate-400 uppercase tracking-tighter">Leads</span>
                  </div>
               </div>
            </div>

            <div className="aspect-[16/8] w-full flex items-end justify-between gap-2 sm:gap-4 relative px-2">
               {/* Horizontal Grid Lines */}
               {[...Array(5)].map((_, i) => (
                  <div key={i} className="absolute left-0 right-0 border-t border-slate-50" style={{ bottom: `${i * 25}%` }} />
               ))}
               
               {/* Bars (Mockup) */}
               {[40, 60, 45, 90, 65, 80, 55, 70, 85, 40, 95, 75].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar relative z-10">
                     <div className="w-full flex flex-col gap-0.5 items-center">
                        <div 
                          className="w-full sm:w-8 bg-blue-100 rounded-t-lg group-hover/bar:bg-blue-500 transition-all duration-500" 
                          style={{ height: `${val * 1.5}px` }}
                        />
                        <div 
                          className="w-full sm:w-8 bg-emerald-100 rounded-lg group-hover/bar:bg-emerald-500 transition-all duration-500" 
                          style={{ height: `${val / 3}px` }}
                        />
                     </div>
                     <span className="text-[9px] font-black text-slate-300 uppercase hidden sm:block">T{i+1}</span>
                  </div>
               ))}
            </div>
         </div>

         {/* Side Info / Promotion */}
         <div className="space-y-8">
            <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#f60]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
               <TrendingUp className="w-10 h-10 text-[#f60] mb-6" />
               <h4 className="text-xl font-black uppercase tracking-tight font-outfit mb-4">Tăng trưởng vượt bậc</h4>
               <p className="text-[14px] text-slate-400 font-medium leading-relaxed mb-8">Bạn muốn biết làm cách nào để đạt được **1.200+** lượt xem mỗi ngày? Nâng cấp lên gói **VIP Nổi bật** ngay hôm nay!</p>
               <button className="w-full py-4 bg-[#f60] hover:bg-[#e50] text-white rounded-2xl font-black text-[12px] uppercase tracking-widest transition-all shadow-xl shadow-orange-500/30">Xem bảng giá VIP</button>
            </div>

            <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm">
               <h3 className="text-[15px] font-black text-slate-800 uppercase tracking-wider mb-6 font-outfit">Top khu vực HOT</h3>
               <div className="space-y-5">
                  {[
                    { area: "Quận 1, TPHCM", growth: "+12.5%", val: 4500 },
                    { area: "Quận 7, TPHCM", growth: "+8.2%", val: 3200 },
                    { area: "Cầu Giấy, Hà Nội", growth: "+5.0%", val: 2800 },
                  ].map((top, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex justify-between items-center text-[13px]">
                          <span className="font-bold text-slate-800">{top.area}</span>
                          <span className="text-emerald-500 font-black">{top.growth}</span>
                       </div>
                       <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(top.val / 5000) * 100}%` }} />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
