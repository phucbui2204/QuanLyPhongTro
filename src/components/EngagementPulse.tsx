"use client";

import { Eye, Heart, TrendingUp, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface EngagementPulseProps {
  views?: number;
  saves?: number;
}

export default function EngagementPulse({ views = 0, saves = 0 }: EngagementPulseProps) {
  const [activeUsers, setActiveUsers] = useState(0);

  useEffect(() => {
    // Simulate real-time active users
    setActiveUsers(Math.floor(Math.random() * 5) + 2);
    const interval = setInterval(() => {
      setActiveUsers(Math.floor(Math.random() * 5) + 2);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <div className="flex items-center gap-2 bg-rose-50 border border-rose-100 px-4 py-2 rounded-full shadow-sm animate-pulse">
        <Users className="w-4 h-4 text-rose-500 fill-rose-500" />
        <span className="text-[12px] font-black text-rose-600 uppercase tracking-tighter">
          {activeUsers} người đang xem tin này
        </span>
      </div>

      <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-full shadow-sm">
        <TrendingUp className="w-4 h-4 text-emerald-500" />
        <span className="text-[12px] font-black text-emerald-600 uppercase tracking-tighter">
          Tin đăng Hot trong 24h
        </span>
      </div>

      <div className="flex items-center gap-4 ml-auto text-slate-400">
         <div className="flex items-center gap-1.5 text-[13px] font-bold">
            <Eye className="w-4 h-4" /> {views.toLocaleString()} lượt xem
         </div>
         <div className="flex items-center gap-1.5 text-[13px] font-bold">
            <Heart className="w-4 h-4" /> {saves.toLocaleString()} lượt lưu
         </div>
      </div>
    </div>
  );
}
