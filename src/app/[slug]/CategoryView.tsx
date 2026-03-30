"use client";

import { use, useState } from "react";
import PropertyCard from "@/components/PropertyCard";
import IntroStats from "@/components/IntroStats";
import SupportCTA from "@/components/SupportCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LISTINGS, PRICE_RANGES, AREA_RANGES, DISTRICTS } from "@/lib/mock-data";
import Link from "next/link";
import { ChevronRight, Filter, LayoutGrid, List, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CategoryView({ category }: { category: any }) {
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});

  const toggleFilter = (type: string, value: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [type]: prev[type] === value ? "" : value
    }));
  };

  // Basic filtering for demo
  const filteredListings = LISTINGS.filter(l => {
     // Mock filtering logic
     if (activeFilters.price && !l.price.includes(activeFilters.price.split('-')[0])) return false;
     return true;
  });

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <div className="container py-4">
        <Breadcrumbs items={[{ label: category.name }]} />

        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm mb-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/10 transition-colors" />
              <h1 className="text-2xl sm:text-4xl font-black text-slate-800 mb-4 font-outfit leading-tight uppercase tracking-tighter">
                {category.title}
              </h1>
              <p className="text-[14px] text-slate-500 leading-relaxed font-medium opacity-80 max-w-[700px]">
                {category.description}
              </p>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-6">
                <span className="text-[13px] font-bold text-slate-400 uppercase tracking-wider">Sắp xếp:</span>
                <div className="flex bg-slate-50 p-1 rounded-xl">
                  {[
                    { id: "newest", label: "Mới nhất" },
                    { id: "price-asc", label: "Giá thấp" },
                    { id: "price-desc", label: "Giá cao" }
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSortBy(s.id)}
                      className={cn(
                        "px-4 py-1.5 rounded-lg text-[12px] font-bold transition-all",
                        sortBy === s.id ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                 <button 
                   onClick={() => setViewMode("list")}
                   className={cn("p-2 rounded-lg transition-all", viewMode === "list" ? "bg-blue-50 text-blue-600" : "text-slate-400 hover:bg-slate-50")}
                 >
                   <List className="w-5 h-5" />
                 </button>
                 <button 
                   onClick={() => setViewMode("grid")}
                   className={cn("p-2 rounded-lg transition-all", viewMode === "grid" ? "bg-blue-50 text-blue-600" : "text-slate-400 hover:bg-slate-50")}
                 >
                   <LayoutGrid className="w-5 h-5" />
                 </button>
              </div>
            </div>

            {/* Listing Grid */}
            <div className={cn(
              "space-y-4",
              viewMode === "grid" && "grid grid-cols-1 md:grid-cols-2 gap-6 space-y-0"
            )}>
              {filteredListings.map((listing, idx) => (
                <PropertyCard key={idx} {...listing} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-12 gap-2">
              <button className="w-12 h-12 flex items-center justify-center bg-[#f60] text-white rounded-2xl font-black shadow-lg shadow-orange-200 transition-transform active:scale-90">1</button>
              <button className="w-12 h-12 flex items-center justify-center bg-white border border-slate-100 hover:bg-slate-50 text-slate-600 rounded-2xl font-black transition-all active:scale-95 shadow-sm">2</button>
              <button className="px-6 h-12 flex items-center justify-center bg-white border border-slate-100 hover:bg-slate-50 text-slate-600 rounded-2xl font-black transition-all active:scale-95 shadow-sm">Trang sau</button>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="w-full lg:w-[320px] shrink-0 space-y-8">
            {/* Price Filter Widget */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
              <h3 className="text-[16px] font-black text-slate-800 mb-6 font-outfit uppercase tracking-tight flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#f60]" />
                Xem theo giá
              </h3>
              <div className="grid grid-cols-1 gap-1">
                {PRICE_RANGES.map((range, i) => (
                  <button 
                    key={i} 
                    onClick={() => toggleFilter("price", range.value)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl transition-all",
                      activeFilters.price === range.value ? "bg-orange-600 text-white" : "hover:bg-orange-50 text-slate-600"
                    )}
                  >
                    <span className="text-[13px] font-bold">{range.label}</span>
                    <ChevronRight className={cn("w-4 h-4 transition-all", activeFilters.price === range.value ? "text-white" : "text-slate-200")} />
                  </button>
                ))}
              </div>
            </div>

            {/* Area Filter Widget */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
              <h3 className="text-[16px] font-black text-slate-800 mb-6 font-outfit uppercase tracking-tight flex items-center gap-2">
                <Filter className="w-4 h-4 text-blue-500" />
                Xem theo diện tích
              </h3>
              <div className="grid grid-cols-1 gap-1">
                {AREA_RANGES.map((range, i) => (
                  <button 
                    key={i} 
                    onClick={() => toggleFilter("area", range.value)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl transition-all",
                      activeFilters.area === range.value ? "bg-blue-600 text-white" : "hover:bg-blue-50 text-slate-600"
                    )}
                  >
                    <span className="text-[13px] font-bold">{range.label}</span>
                    <ChevronRight className={cn("w-4 h-4 transition-all", activeFilters.area === range.value ? "text-white" : "text-slate-200")} />
                  </button>
                ))}
              </div>
            </div>

            {/* District Widget */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-[16px] font-black text-slate-800 mb-5 font-outfit uppercase tracking-tight flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-500" />
                Khu vực nổi bật
              </h3>
              <div className="flex flex-wrap gap-2">
                {DISTRICTS.map((district) => (
                  <Link 
                    key={district} 
                    href="#" 
                    className="px-3 py-2 bg-slate-50 hover:bg-[#f60] hover:text-white rounded-xl text-[12px] font-bold text-slate-500 transition-all active:scale-95"
                  >
                    {district}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <IntroStats />
        <SupportCTA />
      </div>
    </div>
  );
}
