"use client";

import PropertyCard from "@/components/PropertyCard";
import IntroStats from "@/components/IntroStats";
import SupportCTA from "@/components/SupportCTA";
import MainFilterBar from "@/components/MainFilterBar";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ChevronDown, PlayCircle, Info } from "lucide-react";
import { LISTINGS, CITIES, PRICE_RANGES, AREA_RANGES } from "@/lib/mock-data";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const cityInfo = CITIES.find(c => c.slug === selectedCity);

  const filteredListings = LISTINGS.filter(l => {
    const matchesTab = activeTab === "all" || (activeTab === "video" ? l.hasVideo : true);
    const matchesCity = !selectedCity || l.location.toLowerCase().includes((cityInfo?.name || "").toLowerCase());
    return matchesTab && matchesCity;
  });

  const totalPages = Math.ceil(filteredListings.length / itemsPerPage);
  const currentItems = filteredListings.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleCityChange = (citySlug: string | null) => {
    setSelectedCity(citySlug);
    setCurrentPage(1); // Reset to page 1 on filter change
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset to page 1 on tab change
  };

  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <div className="container py-6 flex flex-col lg:flex-row gap-6">
        {/* Main Content Area */}
        <main className="flex-1 space-y-6">
          {/* Main Search Filter Bar */}
          <MainFilterBar />

          {/* Hero Header */}
          <section className="bg-card p-6 rounded-xl shadow-sm border border-border text-center lg:text-left transition-colors">
            <h2 className="text-2xl font-black text-foreground mb-2 font-outfit uppercase tracking-tight">
              {selectedCity 
                ? `Kênh thông tin Phòng Trọ tại ${cityInfo?.name}` 
                : "Kênh thông tin Phòng Trọ số 1 Việt Nam"}
            </h2>
            <p className="text-[14px] text-muted-foreground leading-relaxed mb-8">
              {selectedCity 
                ? `Tìm kiếm phòng trọ, nhà trọ tại ${cityInfo?.name} uy tín, giá rẻ. Hệ thống cập nhật hàng ngàn tin đăng mới mỗi ngày, giúp bạn tìm được chỗ ở ưng ý nhất.`
                : "Phongtro123.com - Kênh thông tin phòng trọ số 1 Việt Nam. Website đăng tin cho thuê phòng trọ miễn phí, tiếp cận hơn 2.5 triệu lượt xem mỗi tháng, uy tín, hiệu quả cao."}
            </p>

            {/* City Selection with Images */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {CITIES.map((city) => (
                <button 
                  key={city.slug}
                  onClick={() => handleCityChange(selectedCity === city.slug ? null : city.slug)}
                  className={cn(
                    "relative group h-[110px] rounded-xl overflow-hidden shadow-sm transition-all border-2",
                    selectedCity === city.slug ? "border-primary shadow-lg scale-[1.02]" : "border-transparent hover:shadow-xl"
                  )}
                >
                  <Image 
                    src={city.image} 
                    alt={city.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-0 right-0 text-center text-white">
                    <span className="text-[14px] font-black uppercase tracking-tight drop-shadow-md">Phòng trọ {city.name}</span>
                  </div>
                  {selectedCity === city.slug && (
                    <div className="absolute top-2 right-2 bg-primary text-white p-1 rounded-full shadow-lg">
                      <ChevronDown className="w-3 h-3 rotate-180" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Content Filter Tabs */}
            <div className="flex items-center gap-6 border-b border-border mb-6 font-bold text-[13px]">
              <button 
                onClick={() => handleTabChange("all")}
                className={cn(
                  "pb-3 transition-all",
                  activeTab === "all" ? "border-b-2 border-primary text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Đề xuất
              </button>
              <button 
                onClick={() => handleTabChange("new")}
                className={cn(
                  "pb-3 transition-all",
                  activeTab === "new" ? "border-b-2 border-primary text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Mới đăng
              </button>
              <button 
                onClick={() => handleTabChange("video")}
                className={cn(
                  "pb-3 transition-all flex items-center gap-1.5 uppercase",
                  activeTab === "video" ? "border-b-2 border-primary text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <PlayCircle className="w-4 h-4" />
                Có video
              </button>
              
              {selectedCity && (
                <div className="ml-auto text-muted-foreground text-[11px] font-medium flex items-center gap-1">
                  Tìm thấy <span className="text-primary font-black">{filteredListings.length}</span> tin tại {cityInfo?.name}
                </div>
              )}
            </div>

            {/* Listing Results */}
            <div className="flex flex-col min-h-[400px]">
              <AnimatePresence mode="popLayout">
                {currentItems.length > 0 ? (
                  currentItems.map((item, idx) => (
                    <motion.div
                      key={item.title + idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <PropertyCard {...item} />
                    </motion.div>
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-20 text-center text-muted-foreground flex flex-col items-center gap-3"
                  >
                    <Info className="w-10 h-10 opacity-20" />
                    <p className="font-bold">Không tìm thấy tin đăng nào phù hợp</p>
                    <button 
                      onClick={() => {handleCityChange(null); handleTabChange("all");}}
                      className="text-primary hover:underline text-sm"
                    >
                      Xóa tất cả bộ lọc
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pagination UI */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center gap-2 sm:gap-3">
                <button 
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 h-10 flex items-center justify-center rounded-xl bg-card border border-border text-muted-foreground font-bold text-sm hover:text-primary transition-all disabled:opacity-30"
                >
                  Trước
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                  // Basic logic to show limited page numbers if totalPages is large
                  if (totalPages > 7) {
                    if (p !== 1 && p !== totalPages && (p < currentPage - 1 || p > currentPage + 1)) {
                      if (p === 2 || p === totalPages - 1) return <span key={p} className="flex items-center text-muted-foreground/30 px-1 italic">...</span>;
                      return null;
                    }
                  }
                  
                  return (
                    <button 
                      key={p}
                      onClick={() => handlePageChange(p)}
                      className={cn(
                        "w-10 h-10 flex items-center justify-center rounded-xl font-bold text-sm transition-all shadow-sm",
                        p === currentPage 
                          ? "bg-primary text-white shadow-primary/20 scale-110" 
                          : "bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/20"
                      )}
                    >
                      {p}
                    </button>
                  );
                })}

                <button 
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 h-10 flex items-center justify-center rounded-xl bg-card border border-border text-muted-foreground font-bold text-sm hover:text-primary transition-all disabled:opacity-30"
                >
                  Sau
                </button>
              </div>
            )}
          </section>
        </main>

        {/* Right Sidebar */}
        <aside className="w-full lg:w-[300px] flex flex-col gap-6">
          {/* Price Range Card */}
          <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
            <h3 className="text-[15px] font-black text-foreground mb-5 font-outfit uppercase tracking-tight flex items-center gap-2">
               <div className="w-1 h-4 bg-amber-400 rounded-full" />
               Xem theo khoảng giá
            </h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[13px] text-muted-foreground font-bold">
              {PRICE_RANGES.map((range, idx) => (
                <Link 
                  key={idx} 
                  href="#" 
                  className="flex items-center gap-1.5 hover:text-primary transition-colors group"
                >
                  <ChevronRight className="w-3 h-3 text-muted-foreground/30 group-hover:text-primary" /> 
                  {range.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Area Card */}
          <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
            <h3 className="text-[15px] font-black text-foreground mb-5 font-outfit uppercase tracking-tight flex items-center gap-2">
               <div className="w-1 h-4 bg-blue-400 rounded-full" />
               Xem theo diện tích
            </h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[13px] text-muted-foreground font-bold">
              {AREA_RANGES.map((range, idx) => (
                <Link 
                  key={idx} 
                  href="#" 
                  className="flex items-center gap-1.5 hover:text-primary transition-colors group"
                >
                  <ChevronRight className="w-3 h-3 text-muted-foreground/30 group-hover:text-primary" />
                  {range.label}
                </Link>
              ))}
            </div>
          </div>

          {/* New Posts Sidebar */}
          <div className="bg-card p-5 rounded-xl border border-border shadow-sm">
            <h3 className="text-sm font-bold text-foreground mb-4 font-outfit uppercase tracking-wider">Tin mới đăng</h3>
            <div className="flex flex-col gap-4">
              {LISTINGS.slice(0, 5).map((item, i) => (
                <Link 
                  key={i} 
                  href={`/listing/${item.slug}`}
                  className="flex gap-3 items-start group cursor-pointer border-b border-border/50 pb-3 last:border-0 last:pb-0 font-outfit"
                >
                  <div className="w-[65px] h-[65px] relative rounded-md overflow-hidden shrink-0 border border-border bg-muted">
                     <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[12px] font-bold text-primary leading-snug line-clamp-2 hover:underline group-hover:text-primary transition-colors uppercase">
                      {item.title}
                    </h4>
                    <div className="flex gap-3 text-[11px] font-bold mt-1">
                      <span className="text-emerald-500 whitespace-nowrap">{item.price}</span>
                      <span className="text-muted-foreground font-normal whitespace-nowrap">{item.time}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* New Articles */}
          <div className="bg-card p-5 rounded-xl border border-border shadow-sm">
            <h3 className="text-sm font-bold text-foreground mb-4 font-outfit uppercase tracking-tight">Bài viết mới</h3>
            <div className="flex flex-col gap-3 text-[13px] text-muted-foreground font-medium leading-normal">
              {[
                "Top 5 khu vực thuê trọ Hà Nội đáng sống nhất trong năm 2026",
                "Gợi ý trang trí và tối ưu phòng trọ nhỏ xinh tại TPHCM",
                "Ở trọ Hà Nội mùa nắng nóng: Tiền điện còn cao hơn cả tiền phòng",
                "Phòng trọ giá rẻ đang dần biến mất tại các khu trung tâm?"
              ].map((text, i) => (
                <Link key={i} href="#" className="flex items-start gap-1 hover:text-primary transition-colors group">
                  <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/30 group-hover:text-primary mt-0.5 shrink-0" /> 
                  <span className="line-clamp-2">{text}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Interesting Topics */}
          <div className="bg-card p-5 rounded-xl border border-border shadow-sm">
            <h3 className="text-sm font-bold text-foreground mb-4 font-outfit uppercase tracking-tight">Có thể bạn quan tâm</h3>
            <div className="flex flex-col gap-3 text-[13px] text-muted-foreground font-medium leading-normal">
              {[
                "Mẫu hợp đồng cho thuê phòng trọ",
                "Cẩn thận các kiểu lừa đảo khi thuê phòng trọ",
                "Kinh nghiệm thuê phòng trọ Sinh Viên"
              ].map((text, i) => (
                <Link key={i} href="#" className="flex items-start gap-1 hover:text-primary transition-colors group">
                  <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/30 group-hover:text-primary mt-0.5 shrink-0" />
                  <span className="line-clamp-2">{text}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <div className="container pb-12">
        <IntroStats />
        <SupportCTA />
      </div>
    </div>
  );
}
