"use client";

import { useState } from "react";
import { 
  BarChart3, 
  FileText, 
  User, 
  History, 
  Heart, 
  LogOut, 
  Settings, 
  ChevronRight,
  MessageSquare,
  CreditCard,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { id: "overview", label: "Tổng quan", icon: BarChart3, href: "/dashboard" },
    { id: "analytics", label: "Phân tích hiệu quả", icon: TrendingUp, href: "/dashboard/analytics" },
    { id: "listings", label: "Quản lý tin đăng", icon: FileText, href: "/dashboard/listings" },
    { id: "messages", label: "Tin nhắn", icon: MessageSquare, href: "/dashboard/messages" },
    { id: "payments", label: "Lịch sử nạp tiền", icon: History, href: "/dashboard/payments" },
    { id: "favorites", label: "Tin đã lưu", icon: Heart, href: "/dashboard/favorites" },
    { id: "profile", label: "Thông tin cá nhân", icon: User, href: "/dashboard/profile" },
    { id: "settings", label: "Cấu hình", icon: Settings, href: "/dashboard/settings" },
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <div className="container py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-[280px] shrink-0">
             <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm sticky top-8">
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-50">
                   <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black text-xl shadow-xl shadow-slate-200">
                      N
                   </div>
                   <div>
                      <h3 className="text-[15px] font-black text-slate-800 uppercase tracking-tight">Nguyễn Hữu Bình</h3>
                      <p className="text-[12px] font-bold text-slate-400">ID: #123456</p>
                   </div>
                </div>

                <div className="space-y-2 mb-8">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-2xl transition-all group",
                          isActive ? "bg-[#f60] text-white shadow-lg shadow-orange-200" : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                        )}
                      >
                        <div className="flex items-center gap-3">
                           <Icon className="w-5 h-5" />
                           <span className="text-[14px] font-black uppercase tracking-tight">{item.label}</span>
                        </div>
                        {isActive && <ChevronRight className="w-4 h-4" />}
                      </Link>
                    );
                  })}
                </div>

                <button className="w-full flex items-center gap-3 p-4 rounded-2xl text-rose-500 hover:bg-rose-50 transition-all font-black text-[14px] uppercase tracking-tight border border-transparent hover:border-rose-100">
                   <LogOut className="w-5 h-5" />
                   Đăng xuất
                </button>
             </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
             {children}
          </main>
        </div>
      </div>
    </div>
  );
}
