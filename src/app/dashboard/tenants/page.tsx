"use client";

import { useState } from "react";
import { TENANTS, LISTINGS, Tenant } from "@/lib/mock-data";
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Phone, 
  Mail, 
  MapPin, 
  Briefcase, 
  CreditCard,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  UserPlus
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Header from "@/components/Header";
import { LayoutDashboard, Home, FileText, PieChart, Wrench, AlertCircle } from "lucide-react";
import Link from "next/link";

import DashboardSidebar from "@/components/DashboardSidebar";

export default function TenantsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [tenants] = useState<Tenant[]>(TENANTS);

  const filteredTenants = tenants.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.phone.includes(searchQuery)
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 flex flex-col">
      <Header />
      
      <div className="flex-1 flex container py-8 gap-8">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Content */}
        <main className="flex-1 space-y-8 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
             <div>
                <h1 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Quản lý Khách thuê</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold">Danh sách khách thuê hiện tại trong hệ thống.</p>
             </div>
             <button className="flex items-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-2xl text-[13px] font-black transition-all shadow-xl shadow-primary/20 hover:-translate-y-1 uppercase tracking-widest">
                <UserPlus className="w-5 h-5 fill-white" /> Thêm khách thuê
             </button>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-4 py-2 rounded-2xl border border-slate-100 dark:border-slate-700 w-full md:w-96">
                <Search className="w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Tìm theo tên, số điện thoại..." 
                  className="bg-transparent border-none focus:outline-none text-sm font-bold w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
             </div>
             <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-[12px] font-black text-slate-400 hover:text-primary transition-colors uppercase tracking-widest">
                <Filter className="w-4 h-4" /> Lọc nâng cao
             </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
             <AnimatePresence mode="popLayout">
                {filteredTenants.map((tenant, idx) => (
                   <TenantCard key={tenant.id} tenant={tenant} index={idx} />
                ))}
             </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}

function TenantCard({ tenant, index }: { tenant: Tenant, index: number }) {
  const room = LISTINGS.find(l => l.id === tenant.roomId);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all group overflow-hidden relative"
    >
       <div className="flex items-start gap-6 relative z-10">
          <div className="w-20 h-20 rounded-[24px] overflow-hidden relative shadow-lg shrink-0 border-2 border-white dark:border-slate-800 group-hover:scale-105 transition-transform duration-500">
             <Image src={tenant.avatar || ""} alt={tenant.name} fill className="object-cover" />
          </div>
          <div className="flex-1 space-y-4">
             <div className="flex items-start justify-between">
                <div>
                   <h3 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">{tenant.name}</h3>
                   <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase rounded-md border border-emerald-100 dark:border-emerald-500/20 flex items-center gap-1">
                         <ShieldCheck className="w-3 h-3" /> Đã xác minh
                      </span>
                   </div>
                </div>
                <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-primary transition-colors">
                   <MoreVertical className="w-4 h-4" />
                </button>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <InfoItem icon={Phone} label={tenant.phone} />
                <InfoItem icon={Briefcase} label={tenant.job} />
                <div className="col-span-2">
                   <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
                      <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
                         <Home className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                         <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-0.5">Phòng đang thuê</p>
                         <p className="text-[12px] font-bold text-slate-800 dark:text-slate-200 truncate">{room?.title || "Chưa xác định"}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                   </div>
                </div>
             </div>

             <div className="pt-2 flex items-center justify-between border-t border-slate-50 dark:border-slate-800 mt-4">
                <button className="text-[12px] font-black text-primary uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                   Chi tiết hồ sơ <ExternalLink className="w-3 h-3" />
                </button>
                <button className="text-[12px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest flex items-center gap-1 transition-all">
                   <FileText className="w-3 h-3" /> Hợp đồng
                </button>
             </div>
          </div>
       </div>

       {/* Deco element */}
       <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
    </motion.div>
  );
}

function NavItem({ icon: Icon, label, active = false, badge }: any) {
  return (
    <div className={cn(
      "w-full flex items-center justify-between px-5 py-3.5 rounded-2xl transition-all font-black text-[13px] uppercase tracking-wide group cursor-pointer",
      active ? "bg-primary text-white shadow-lg shadow-primary/25 scale-[1.02]" : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-primary"
    )}>
       <div className="flex items-center gap-3">
          <Icon className={cn("w-5 h-5", active ? "fill-white/20" : "text-slate-400 group-hover:text-primary")} />
          {label}
       </div>
       {badge && <span className="bg-rose-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-black">{badge}</span>}
    </div>
  );
}

function InfoItem({ icon: Icon, label }: { icon: any, label: string }) {
  return (
    <div className="flex items-center gap-2 min-w-0">
       <Icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
       <span className="text-[12px] font-bold text-slate-600 dark:text-slate-400 truncate">{label}</span>
    </div>
  );
}
