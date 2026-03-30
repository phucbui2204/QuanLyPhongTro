"use client";

import BlogCard from "@/components/BlogCard";
import IntroStats from "@/components/IntroStats";
import SupportCTA from "@/components/SupportCTA";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const blogs = [
    {
      category: "TIN TỨC THỊ TRƯỜNG",
      title: "Top 5 khu vực thuê trọ Hà Nội đáng sống nhất trong năm 2026",
      excerpt: "5 khu vực đáng thuê trọ tại Hà Nội trong năm 2026Tiêu chí tìm thuê phòng trọ của giới trẻ Hà Nội năm 2026Tiêu chí tìm thuê phòng trọ Hà Nội...",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
    },
    {
      category: "TRANG TRÍ PHÒNG TRỌ",
      title: "Gợi ý trang trí và tối ưu phòng trọ nhỏ xinh tại TPHCM",
      excerpt: "Hướng dẫn trang trí phòng trọ nhỏ xinh TPHCMGợi ý sắp xếp không gian thông minh cho phòng trọ nhỏ. Nghệ thuật cơi nới diện tích...",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
    },
    {
      category: "TIN TỨC THỊ TRƯỜNG",
      title: "Ở trọ Hà Nội mùa nắng nóng: Tiền điện còn cao hơn cả tiền phòng",
      excerpt: "Phòng trọ Hà Nội mùa nắng nóngThực trạng giá điện tại các khu trọ Hà NộiBước sang tháng 5, khi Hà Nội bắt đầu những ngày oi bức với nhiệt...",
      image: "https://images.unsplash.com/photo-1556911223-e1520288c02b?auto=format&fit=crop&q=80&w=800"
    },
    {
      category: "TIN TỨC THỊ TRƯỜNG",
      title: "Phòng trọ giá rẻ đang dần biến mất tại các khu trung tâm?",
      excerpt: "Phòng trọ giá rẻ dần biến mất khỏi trung tâm TPHCMNguyên nhân: Tại sao phòng trọ giá rẻ \"mất tích\"?Phòng trọ giá rẻ tại các quận trung tâ...",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800"
    },
    {
      category: "KINH NGHIỆM",
      title: "Năm 2025: Người đi làm sẽ ưa chuộng loại phòng trọ nào?",
      excerpt: "Mô hình phòng trọ người đi làm ưa chuộng năm 2025Những loại hình phòng trọ người đi làm ưa chuộng năm 20251. Phòng trọ truyền thống có n...",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
    },
    {
      category: "TIN TỨC THỊ TRƯỜNG",
      title: "Giá phòng trọ TPHCM tháng 8/2025: Tăng hay giảm? Người thuê nên lưu ý điều gì?",
      excerpt: "Giá phòng trọ TPHCM T8/2025 tăng hay giảm? Diễn biến giá phòng trọ TPHCM tháng 8/20251. Tình hình chungTháng 8/2025, thị trường phòng...",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const categories = ["Tất cả", "Trường học", "Kinh nghiệm", "Hỏi đáp", "Mẫu hợp đồng", "Trang trí"];

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <div className="container py-4">
        <Breadcrumbs items={[{ label: "Blog & Tin tức" }]} />

        {/* Featured Post */}
        <div className="relative w-full h-[400px] sm:h-[500px] rounded-[48px] overflow-hidden mb-12 mt-4 group shadow-2xl shadow-slate-200">
           <img 
             src={blogs[0].image} 
             className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
             alt="Featured"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
           <div className="absolute bottom-0 left-0 p-8 sm:p-12 max-w-[800px]">
              <span className="px-4 py-1.5 bg-[#f60] text-white rounded-full text-[11px] font-black uppercase tracking-widest mb-4 inline-block shadow-lg shadow-orange-500/30">Nổi bật</span>
              <h1 className="text-3xl sm:text-5xl font-black text-white mb-6 leading-tight font-outfit uppercase tracking-tighter">
                {blogs[0].title}
              </h1>
              <p className="text-slate-300 text-[15px] font-medium leading-relaxed mb-8 line-clamp-2 max-w-[600px] opacity-80">
                {blogs[0].excerpt}
              </p>
              <button className="px-8 py-4 bg-white hover:bg-[#f60] hover:text-white text-slate-900 rounded-2xl font-black text-[13px] uppercase tracking-widest transition-all shadow-xl active:scale-95">Đọc bài viết ngay</button>
           </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
           <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <button 
                  key={cat} 
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-[13px] font-black uppercase tracking-tight transition-all active:scale-95",
                    i === 0 ? "bg-slate-900 text-white shadow-xl shadow-slate-200" : "bg-white border border-slate-100 text-slate-400 hover:border-slate-300 hover:text-slate-700"
                  )}
                >
                  {cat}
                </button>
              ))}
           </div>
           
           <div className="flex items-center gap-4 px-6 py-2.5 bg-white rounded-xl border border-slate-100 shadow-sm text-slate-400 font-bold text-[13px]">
              <Search className="w-4 h-4" />
              <input type="text" placeholder="Tìm kiếm bài viết..." className="bg-transparent outline-none w-40" />
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
           {/* Main Blog List */}
           <div className="flex-1 min-w-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                 {blogs.map((blog, idx) => (
                   <BlogCard key={idx} {...blog} />
                 ))}
              </div>
              
              {/* Pagination */}
              <div className="flex justify-center mt-12 gap-3 mb-20">
                <button className="w-12 h-12 flex items-center justify-center bg-[#f60] text-white rounded-2xl font-black shadow-lg shadow-orange-200 transition-transform active:scale-90">1</button>
                <button className="w-12 h-12 flex items-center justify-center bg-white border border-slate-100 hover:bg-slate-50 text-slate-600 rounded-2xl font-black transition-all active:scale-95 shadow-sm">2</button>
                <button className="px-6 h-12 flex items-center justify-center bg-white border border-slate-100 hover:bg-slate-50 text-slate-600 rounded-2xl font-black transition-all active:scale-95 shadow-sm whitespace-nowrap">Trang sau</button>
              </div>
           </div>

           {/* Sidebar */}
           <aside className="w-full lg:w-[350px] shrink-0 space-y-12">
              {/* Most Read Posts */}
              <div className="bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm">
                 <h3 className="text-[15px] font-black text-slate-800 uppercase tracking-wider mb-8 font-outfit border-b border-slate-50 pb-4">Tin xem nhiều nhất</h3>
                 <div className="space-y-6">
                    {blogs.slice(1, 4).map((blog, i) => (
                      <Link key={i} href="#" className="flex gap-4 group">
                         <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                            <img src={blog.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                         </div>
                         <div className="space-y-1">
                            <h4 className="text-[13px] font-black text-slate-800 line-clamp-2 leading-snug group-hover:text-[#f60] transition-colors">{blog.title}</h4>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{blog.category}</p>
                         </div>
                      </Link>
                    ))}
                 </div>
              </div>

              {/* Market Trends Card */}
              <div className="bg-slate-900 rounded-[32px] p-8 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                 <h3 className="text-xl font-black uppercase tracking-tight mb-6 font-outfit relative z-10">Xu hướng thị trường</h3>
                 <div className="space-y-5 relative z-10">
                    {[
                      { l: "Giá thuê TPHCM", v: "+5.2%", c: "text-emerald-400" },
                      { l: "Giá thuê Hà Nội", v: "+3.8%", c: "text-emerald-400" },
                      { l: "Nhu cầu căn hộ", v: "+12.5%", c: "text-emerald-400" },
                      { l: "Nguồn cung mới", v: "-2.1%", c: "text-rose-400" },
                    ].map((trend, i) => (
                      <div key={i} className="flex justify-between items-center text-[13px] border-b border-white/5 pb-3">
                         <span className="text-slate-400 font-bold">{trend.l}</span>
                         <span className={cn("font-black", trend.c)}>{trend.v}</span>
                      </div>
                    ))}
                 </div>
                 <button className="w-full py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-black text-[11px] uppercase tracking-widest transition-all mt-8">Xem báo cáo chi tiết</button>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-orange-50 rounded-[32px] p-8 border border-orange-100">
                 <h3 className="text-[15px] font-black text-slate-800 uppercase tracking-tight mb-2">Nhận tin bất động sản</h3>
                 <p className="text-[12px] text-slate-500 font-medium mb-6">Đăng ký để nhận những mẹo tìm phòng và tin tức mới nhất từ Phongtro123.</p>
                 <div className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Email của bạn..." 
                      className="w-full h-12 bg-white rounded-xl border border-orange-200 px-4 text-sm font-bold text-slate-700 outline-none focus:border-[#f60] transition-all"
                    />
                    <button className="w-full h-12 bg-[#f60] text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-lg shadow-orange-200 transition-all active:scale-95">Đăng ký ngay</button>
                 </div>
              </div>
           </aside>
        </div>

        <div className="border-t border-slate-100 pt-10">
          <IntroStats />
          <SupportCTA />
        </div>
      </div>
    </div>
  );
}
