"use client";

import { MapPin, ChevronDown, Search, DollarSign, Maximize, Home, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { CATEGORIES, PRICE_RANGES, AREA_RANGES, CITIES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import FilterModal from "./FilterModal";

export default function MainFilterBar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-[#febb02] dark:bg-amber-600 p-2 rounded-xl shadow-lg border border-amber-400 dark:border-amber-700 transition-colors duration-500">
        <div className="flex flex-col gap-2">
          {/* Dropdown Filters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-card p-1 rounded-lg border border-border/10">
            {/* Category */}
            <div 
              onClick={() => setIsModalOpen(true)}
              className="md:col-span-3 flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors cursor-pointer border-r border-border/50 last:border-0 group"
            >
              <Home className="w-4 h-4 text-muted-foreground group-hover:text-amber-500" />
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-muted-foreground uppercase leading-none mb-1">Loại tin</span>
                 <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-foreground truncate">Tất cả loại tin</span>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                 </div>
              </div>
            </div>

            {/* City */}
            <div 
              onClick={() => setIsModalOpen(true)}
              className="md:col-span-2 flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors cursor-pointer border-r border-border/50 last:border-0 group"
            >
              <MapPin className="w-4 h-4 text-muted-foreground group-hover:text-amber-500" />
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-muted-foreground uppercase leading-none mb-1">Toàn quốc</span>
                 <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-foreground truncate">Tỉnh thành</span>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                 </div>
              </div>
            </div>

            {/* Price */}
            <div 
              onClick={() => setIsModalOpen(true)}
              className="md:col-span-2 flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors cursor-pointer border-r border-border/50 last:border-0 group"
            >
              <DollarSign className="w-4 h-4 text-muted-foreground group-hover:text-amber-500" />
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-muted-foreground uppercase leading-none mb-1">Khoảng giá</span>
                 <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-foreground truncate">Chọn mức giá</span>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                 </div>
              </div>
            </div>

            {/* Area */}
            <div 
              onClick={() => setIsModalOpen(true)}
              className="md:col-span-2 flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors cursor-pointer border-r border-border/50 last:border-0 group"
            >
              <Maximize className="w-4 h-4 text-muted-foreground group-hover:text-amber-500" />
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-muted-foreground uppercase leading-none mb-1">Diện tích</span>
                 <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-foreground truncate">Chọn diện tích</span>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                 </div>
              </div>
            </div>

            {/* Advanced Filters Button */}
            <div 
              onClick={() => setIsModalOpen(true)}
              className="md:col-span-1 flex items-center justify-center hover:bg-muted transition-colors cursor-pointer border-r border-border/50 last:border-0 group"
            >
              <SlidersHorizontal className="w-5 h-5 text-muted-foreground group-hover:text-emerald-500" />
            </div>

            <button className="md:col-span-2 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white rounded-md py-4 transition-all active:scale-95 font-black text-[14px] uppercase tracking-wider shadow-inner">
              <Search className="w-5 h-5" />
              Tìm kiếm
            </button>
          </div>
        </div>
      </div>

      <FilterModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
