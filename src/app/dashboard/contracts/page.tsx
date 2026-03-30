"use client";

import { useState } from "react";
import { CONTRACTS, LISTINGS, TENANTS, Contract } from "@/lib/mock-data";
import { 
  FileText, 
  Search, 
  Filter, 
  Plus, 
  Calendar, 
  Clock, 
  DollarSign, 
  User, 
  Home, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  Download,
  Eye,
  LayoutDashboard,
  Users,
  PieChart,
  Wrench,
  X,
  ShieldCheck,
  FileCheck,
  CreditCard
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Link from "next/link";

import DashboardSidebar from "@/components/DashboardSidebar";

export default function ContractsPage() {
  const [contracts] = useState<Contract[]>(CONTRACTS);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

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
                <h1 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Quản lý Hợp đồng</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold font-outfit">Lưu trữ và quản lý hợp đồng điện tử của khách thuê.</p>
             </div>
             <button className="flex items-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-2xl text-[13px] font-black transition-all shadow-xl shadow-primary/20 hover:-translate-y-1 uppercase tracking-widest">
                <Plus className="w-5 h-5 fill-white" /> Tạo hợp đồng mới
             </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
             {contracts.map((contract) => (
                <ContractRow 
                  key={contract.id} 
                  contract={contract} 
                  onView={() => setSelectedContract(contract)}
                />
             ))}
          </div>
        </main>
      </div>

      <AnimatePresence>
        {selectedContract && (
          <ContractDetailModal 
            contract={selectedContract} 
            onClose={() => setSelectedContract(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ContractRow({ contract, onView }: { contract: Contract, onView: () => void }) {
  const tenant = TENANTS.find(t => t.id === contract.tenantId);
  const room = LISTINGS.find(l => l.id === contract.roomId);

  const statusMap = {
    active: { label: "Hiệu lực", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20", icon: CheckCircle2 },
    expired: { label: "Hết hạn", color: "text-slate-400 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700", icon: Clock },
    terminated: { label: "Đã thanh lý", color: "text-rose-500 bg-rose-50 dark:bg-rose-500/10 border-rose-100 dark:border-rose-500/20", icon: AlertCircle }
  };

  const status = statusMap[contract.status];

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all flex flex-col lg:flex-row lg:items-center gap-6">
       <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center border border-orange-100 dark:border-orange-500/20">
                <FileText className="w-6 h-6 text-orange-500" />
             </div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1 text-nowrap">Mã hợp đồng</p>
                <p className="text-sm font-black text-slate-800 dark:text-white">#{contract.id}</p>
             </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center border border-blue-100 dark:border-blue-500/20">
                <User className="w-6 h-6 text-blue-500" />
             </div>
             <div className="min-w-0">
                <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Khách thuê</p>
                <p className="text-sm font-black text-slate-800 dark:text-white truncate">{tenant?.name}</p>
             </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center border border-emerald-100 dark:border-emerald-500/20">
                <Calendar className="w-6 h-6 text-emerald-500" />
             </div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Thời hạn</p>
                <p className="text-sm font-black text-slate-800 dark:text-white">{contract.startDate} → {contract.endDate}</p>
             </div>
          </div>
       </div>

       <div className="flex items-center justify-between lg:justify-end gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-50 dark:border-slate-800">
          <div className="text-right">
             <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Tiền thuê</p>
             <p className="text-sm font-black text-primary">{contract.monthlyRent.toLocaleString()}đ</p>
          </div>
          
          <div className={cn("px-4 py-1.5 rounded-xl border text-[11px] font-black uppercase flex items-center gap-1.5", status.color)}>
             <status.icon className="w-3 h-3" />
             {status.label}
          </div>

          <div className="flex gap-2">
             <button 
                onClick={onView}
                className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-primary transition-colors flex items-center justify-center border border-slate-100 dark:border-slate-700"
             >
                <Eye className="w-4 h-4" />
             </button>
             <button className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-emerald-500 transition-colors flex items-center justify-center border border-slate-100 dark:border-slate-700">
                <Download className="w-4 h-4" />
             </button>
          </div>
       </div>
    </div>
  );
}

function ContractDetailModal({ contract, onClose }: { contract: Contract, onClose: () => void }) {
  const tenant = TENANTS.find(t => t.id === contract.tenantId);
  const room = LISTINGS.find(l => l.id === contract.roomId);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-[48px] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
      >
        <div className="flex flex-col h-[85vh]">
          {/* Header */}
          <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between shrink-0">
             <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                   <FileCheck className="w-8 h-8 text-primary" />
                </div>
                <div>
                   <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Chi tiết Hợp đồng #{contract.id}</h2>
                   <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase rounded-md border border-emerald-100 dark:border-emerald-500/20 flex items-center gap-1">
                         <ShieldCheck className="w-3 h-3" /> Bản điện tử có hiệu lực pháp lý
                      </span>
                   </div>
                </div>
             </div>
             <button onClick={onClose} className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-rose-500 transition-colors border border-slate-100 dark:border-slate-700">
                <X className="w-6 h-6" />
             </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                   <h3 className="text-[13px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary" /> Bên thuê (Khách hàng)
                   </h3>
                   <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-[32px] border border-slate-100 dark:border-slate-700 space-y-4">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-xl border-2 border-white dark:border-slate-700 overflow-hidden shadow-sm relative shrink-0">
                            <img src={tenant?.avatar} alt={tenant?.name} className="w-full h-full object-cover" />
                         </div>
                         <div>
                            <p className="font-black text-slate-900 dark:text-white">{tenant?.name}</p>
                            <p className="text-xs font-bold text-slate-500">{tenant?.job}</p>
                         </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Số điện thoại</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{tenant?.phone}</p>
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Số CCCD</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{tenant?.idNumber}</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="space-y-6">
                   <h3 className="text-[13px] font-black text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500" /> Tài sản cho thuê (Phòng)
                   </h3>
                   <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-[32px] border border-slate-100 dark:border-slate-700 space-y-4">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center shrink-0">
                            <Home className="w-6 h-6 text-blue-600" />
                         </div>
                         <div className="min-w-0">
                            <p className="font-black text-slate-900 dark:text-white truncate">{room?.title}</p>
                            <p className="text-xs font-bold text-slate-500 truncate">{room?.address}</p>
                         </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Giá thuê Niêm yết</p>
                            <p className="text-sm font-bold text-primary">{room?.price}</p>
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Diện tích</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{room?.area}</p>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             <div className="space-y-6">
                <h3 className="text-[13px] font-black text-orange-500 uppercase tracking-[0.2em] flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-orange-500" /> Điều khoản tài chính & Hiệu lực
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                   <DetailStat label="Tiền cọc" value={`${contract.deposit.toLocaleString()}đ`} icon={DollarSign} color="text-orange-500" bg="bg-orange-50 dark:bg-orange-500/10" />
                   <DetailStat label="Giá thuê thực tế" value={`${contract.monthlyRent.toLocaleString()}đ`} icon={CreditCard} color="text-primary" bg="bg-primary/5" />
                   <DetailStat label="Ngày bắt đầu" value={contract.startDate} icon={Calendar} color="text-blue-500" bg="bg-blue-50 dark:bg-blue-500/10" />
                   <DetailStat label="Ngày kết thúc" value={contract.endDate} icon={Clock} color="text-rose-500" bg="bg-rose-50 dark:bg-rose-500/10" />
                </div>
             </div>

             <div className="space-y-6 pb-8">
                <h3 className="text-[13px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-slate-400" /> Các điều khoản bổ sung
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {contract.terms.map((term, i) => (
                      <div key={i} className="flex gap-3 p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                         <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                         </div>
                         <p className="text-sm font-bold text-slate-600 dark:text-slate-400">{term}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Footer */}
          <div className="p-8 border-t border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex gap-4 shrink-0">
             <button className="flex-1 py-4 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl text-[13px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-300 transition-all">
                <Download className="w-5 h-5" /> Tải về bản PDF
             </button>
             <button className="flex-[2] py-4 bg-primary text-white rounded-2xl text-[13px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all active:scale-95">
                Xác nhận & Gửi thông báo cho khách
             </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function DetailStat({ label, value, icon: Icon, color, bg }: any) {
  return (
    <div className={cn("p-5 rounded-[28px] border border-slate-100 dark:border-slate-800 space-y-3", bg)}>
       <Icon className={cn("w-5 h-5", color)} />
       <div>
          <p className="text-[10px] font-black text-slate-400 uppercase mb-0.5">{label}</p>
          <p className={cn("text-base font-black truncate", color)}>{value}</p>
       </div>
    </div>
  );
}
