"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Home, 
  Users, 
  FileText, 
  PieChart, 
  Wrench,
  AlertCircle 
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { icon: LayoutDashboard, label: "Tổng quan", href: "/dashboard" },
    { icon: Home, label: "Quản lý phòng", href: "/dashboard" }, // Tạm thời về dashboard
    { icon: Users, label: "Khách thuê", href: "/dashboard/tenants" },
    { icon: FileText, label: "Hợp đồng", href: "/dashboard/contracts" },
    { icon: PieChart, label: "Báo cáo tài chính", href: "#" },
    { icon: Wrench, label: "Yêu cầu sửa chữa", href: "#", badge: "2" },
  ];

  return (
    <aside className="w-64 hidden lg:flex flex-col gap-4">
      <div className="p-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.label} href={item.href}>
              <button className={cn(
                "w-full flex items-center justify-between px-5 py-3.5 rounded-2xl transition-all font-black text-[13px] uppercase tracking-wide group mb-1 last:mb-0",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/25 scale-[1.02]" 
                  : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-primary"
              )}>
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-5 h-5", isActive ? "fill-white/20" : "text-slate-400 group-hover:text-primary")} />
                  {item.label}
                </div>
                {item.badge && (
                  <span className="bg-rose-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-black animate-bounce group-hover:animate-none">
                    {item.badge}
                  </span>
                )}
              </button>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto p-6 bg-gradient-to-br from-primary to-blue-600 rounded-[32px] text-white space-y-4 shadow-xl shadow-primary/20">
         <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
         </div>
         <p className="text-[13px] font-bold leading-tight">Nâng cấp gói Premium để nhận báo cáo chi tiết!</p>
         <button className="w-full py-3 bg-white text-primary rounded-2xl text-[12px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors">Nâng cấp ngay</button>
      </div>
    </aside>
  );
}
