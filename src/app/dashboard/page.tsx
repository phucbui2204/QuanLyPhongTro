"use client";

import { useState } from "react";
import { LISTINGS, Listing } from "@/lib/mock-data";
import { 
  LayoutDashboard, 
  Home, 
  Users, 
  FileText, 
  Wrench, 
  PieChart, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  TrendingUp,
  ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import DashboardSidebar from "@/components/DashboardSidebar";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [listings, setListings] = useState<Listing[]>(LISTINGS.slice(0, 10)); // Lấy 10 tin tiêu biểu
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const stats = [
    { label: "Tổng số phòng", value: "24", icon: Home, color: "text-blue-500", bg: "bg-blue-50", trend: "+2 tháng này" },
    { label: "Đang trống", value: "8", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50", trend: "-1 tuần qua" },
    { label: "Đã thuê", value: "14", icon: Users, color: "text-amber-500", bg: "bg-amber-50", trend: "+3 tháng này" },
    { label: "Doanh thu tháng (đ)", value: "56.4tr", icon: TrendingUp, color: "text-rose-500", bg: "bg-rose-50", trend: "+12%" },
  ];

  const filteredListings = listings.filter(l => 
    (activeTab === "all" || l.status === activeTab) &&
    l.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'available':
        return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[11px] font-black uppercase rounded-full border border-emerald-200">Còn trống</span>;
      case 'rented':
        return <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[11px] font-black uppercase rounded-full border border-amber-200">Đã thuê</span>;
      case 'maintenance':
        return <span className="px-3 py-1 bg-rose-100 text-rose-700 text-[11px] font-black uppercase rounded-full border border-rose-200">Bảo trì</span>;
      default:
        return <span className="px-3 py-1 bg-slate-100 text-slate-700 text-[11px] font-black uppercase rounded-full">Yêu cầu duyệt</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 flex flex-col">
      <Header />
      
      <div className="flex-1 flex container py-8 gap-8">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Dashboard Area */}
        <main className="flex-1 space-y-8">
          {/* Header & New Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
             <div>
                <h1 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Trung tâm Quản lý</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold">Chào mừng trở lại, bạn đang quản lý 24 phòng trọ.</p>
             </div>
             <button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-2xl text-[13px] font-black transition-all shadow-xl shadow-primary/20 hover:-translate-y-1 active:scale-95 uppercase tracking-widest"
             >
                <Plus className="w-5 h-5 fill-white" /> Thêm phòng mới
             </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
             {stats.map((stat, idx) => (
                <StatCard key={idx} {...stat} />
             ))}
          </div>

          {/* Table Control Bar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-4 py-2 rounded-2xl border border-slate-100 dark:border-slate-700 w-full md:w-96">
                <Search className="w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Tìm kiếm phòng..." 
                  className="bg-transparent border-none focus:outline-none text-sm font-bold w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
             </div>
             
             <div className="flex items-center gap-3">
                <div className="flex border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden p-1 bg-slate-50 dark:bg-slate-950">
                    <TabButton active={activeTab === "all"} onClick={() => setActiveTab("all")}>Tất cả</TabButton>
                    <TabButton active={activeTab === "available"} onClick={() => setActiveTab("available")}>Trống</TabButton>
                    <TabButton active={activeTab === "rented"} onClick={() => setActiveTab("rented")}>Đã thuê</TabButton>
                </div>
                <button className="w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                   <Filter className="w-4 h-4" />
                </button>
             </div>
          </div>

          {/* Properties Table */}
          <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/20 overflow-hidden">
             <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                         <th className="px-8 py-5 text-[12px] font-black text-slate-400 uppercase tracking-widest italic">Phòng / Địa chỉ</th>
                         <th className="px-6 py-5 text-[12px] font-black text-slate-400 uppercase tracking-widest italic">Giá thuê</th>
                         <th className="px-6 py-5 text-[12px] font-black text-slate-400 uppercase tracking-widest italic text-center">Trạng thái</th>
                         <th className="px-6 py-5 text-[12px] font-black text-slate-400 uppercase tracking-widest italic">Cập nhật</th>
                         <th className="px-8 py-5 text-[12px] font-black text-slate-400 uppercase tracking-widest italic text-right">Lượt xem</th>
                         <th className="px-8 py-5 text-[12px] font-black text-slate-400 uppercase tracking-widest italic text-right">Thao tác</th>
                      </tr>
                   </thead>
                   <tbody>
                      <AnimatePresence mode="popLayout">
                        {filteredListings.map((listing) => (
                          <motion.tr 
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            key={listing.id} 
                            className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/30 dark:hover:bg-slate-800/20 transition-colors group"
                          >
                            <td className="px-8 py-4">
                               <div className="flex items-center gap-4">
                                  <div className="w-14 h-14 rounded-2xl overflow-hidden relative shadow-inner shrink-0">
                                     <Image src={listing.image} alt="room" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                  </div>
                                  <div className="flex flex-col min-w-[200px]">
                                     <span className="text-[14px] font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">{listing.title}</span>
                                     <span className="text-[12px] text-slate-400 font-bold truncate">{listing.address}</span>
                                  </div>
                               </div>
                            </td>
                            <td className="px-6 py-4">
                               <span className="text-[14px] font-black text-emerald-500">{listing.price}</span>
                            </td>
                            <td className="px-6 py-4 text-center">
                               {getStatusBadge(listing.status)}
                            </td>
                            <td className="px-6 py-4">
                               <div className="flex flex-col">
                                  <span className="text-[12px] font-black text-slate-900 dark:text-white uppercase">{listing.postedTime}</span>
                                  <span className="text-[10px] text-slate-400 font-bold italic">Bởi {listing.author}</span>
                               </div>
                            </td>
                            <td className="px-8 py-4 text-right">
                               <div className="flex items-center justify-end gap-1.5 text-slate-400 font-black text-[13px]">
                                  {listing.monthlyViews || 120} <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
                               </div>
                            </td>
                            <td className="px-8 py-4 text-right">
                               <div className="flex items-center justify-end gap-2">
                                  <ActionBtn icon={Eye} color="hover:text-blue-500" />
                                  <ActionBtn icon={Edit} color="hover:text-amber-500" />
                                  <ActionBtn icon={Trash2} color="hover:text-rose-500" />
                               </div>
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                   </tbody>
                </table>
             </div>
             
             {/* Pagination Placeholder in Dashboard */}
             <div className="p-6 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[12px] font-bold text-slate-400 italic">Hiển thị {filteredListings.length} trong tổng số 24 phòng</span>
                <div className="flex gap-2">
                   <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-[12px] font-black text-slate-400 hover:text-primary transition-colors">Trước</button>
                   <button className="w-10 h-10 bg-primary text-white rounded-xl text-[12px] font-black shadow-lg shadow-primary/20">1</button>
                   <button className="w-10 h-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-[12px] font-black text-slate-400 hover:text-primary transition-colors">2</button>
                   <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-[12px] font-black text-slate-400 hover:text-primary transition-colors">Sau</button>
                </div>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon: Icon, label, active = false, badge }: { icon: any, label: string, active?: boolean, badge?: string }) {
  return (
    <button className={cn(
      "w-full flex items-center justify-between px-5 py-3.5 rounded-2xl transition-all font-black text-[13px] uppercase tracking-wide group",
      active ? "bg-primary text-white shadow-lg shadow-primary/25 scale-[1.02]" : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-primary"
    )}>
       <div className="flex items-center gap-3">
          <Icon className={cn("w-5 h-5", active ? "fill-white/20" : "text-slate-400 group-hover:text-primary")} />
          {label}
       </div>
       {badge && <span className="bg-rose-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-black animate-bounce">{badge}</span>}
    </button>
  );
}

function StatCard({ label, value, icon: Icon, color, bg, trend }: any) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-primary/10 transition-all group overflow-hidden relative">
       <div className="relative z-10 flex flex-col gap-4">
          <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500", bg)}>
             <Icon className={cn("w-6 h-6", color)} />
          </div>
          <div className="space-y-1">
             <p className="text-[12px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{label}</p>
             <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-baseline gap-2">
                {value}
                <span className="text-[11px] font-black text-emerald-500 italic lowercase tracking-tight">{trend}</span>
             </h3>
          </div>
       </div>
       {/* Small vector deco */}
       <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
          <Icon className="w-24 h-24 transform translate-x-1/2 -translate-y-1/2" />
       </div>
    </div>
  );
}

function TabButton({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all",
        active ? "bg-white dark:bg-slate-800 text-primary shadow-sm" : "text-slate-400 hover:text-slate-600"
      )}
    >
      {children}
    </button>
  );
}

function ActionBtn({ icon: Icon, color }: { icon: any, color: string }) {
  return (
    <button className={cn("w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 transition-all active:scale-90 border border-slate-100 dark:border-slate-700", color)}>
       <Icon className="w-4 h-4" />
    </button>
  );
}

function AddRoomModal({ isOpen, onClose, onSave }: { isOpen: boolean, onClose: () => void, onSave: (data: any) => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[40px] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
      >
        <div className="p-8 sm:p-10">
           <div className="flex items-center justify-between mb-8">
              <div>
                 <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase">Thêm phòng mới</h2>
                 <p className="text-slate-500 dark:text-slate-400 text-sm font-bold font-outfit">Điền đầy đủ thông tin để niêm yết phòng trọ của bạn.</p>
              </div>
              <button 
                onClick={onClose}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-primary transition-colors border border-slate-100 dark:border-slate-700"
              >
                <Trash2 className="w-5 h-5" />
              </button>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1 italic">Tên phòng / Tiêu đề</label>
                 <input type="text" placeholder="VD: Phòng trọ cao cấp Quận 1" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-primary transition-colors font-bold text-sm" />
              </div>
              <div className="space-y-2">
                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1 italic">Giá thuê (VNĐ/tháng)</label>
                 <input type="text" placeholder="VD: 5.500.000" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-primary transition-colors font-bold text-sm" />
              </div>
              <div className="space-y-2">
                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1 italic">Diện tích (m²)</label>
                 <input type="text" placeholder="VD: 25" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-primary transition-colors font-bold text-sm" />
              </div>
              <div className="space-y-2">
                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1 italic">Trạng thái ban đầu</label>
                 <select className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-primary transition-colors font-bold text-sm appearance-none cursor-pointer">
                    <option value="available">Còn trống</option>
                    <option value="rented">Đã thuê</option>
                    <option value="maintenance">Bảo trì</option>
                 </select>
              </div>
              <div className="sm:col-span-2 space-y-2">
                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1 italic">Địa chỉ chính xác</label>
                 <input type="text" placeholder="VD: 123 Lê Lợi, Phường Bến Thành, Quận 1" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-primary transition-colors font-bold text-sm" />
              </div>
           </div>

           <div className="mt-10 flex gap-4">
              <button 
                onClick={onClose}
                className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-[20px] text-[13px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all font-outfit"
              >
                Hủy bỏ
              </button>
              <button 
                onClick={() => onSave({})}
                className="flex-1 py-4 bg-primary text-white rounded-[20px] text-[13px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all active:scale-95 font-outfit"
              >
                Lưu tin đăng
              </button>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
