"use client";

import { X, Home, Users, Layout, Building2, Building, MapPin, ChevronDown, DollarSign, Maximize, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CATEGORIES, PRICE_RANGES, AREA_RANGES, CITIES, DISTRICTS, AMENITIES } from "@/lib/mock-data";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORY_ICONS: Record<string, any> = {
  Home: Home,
  Users: Users,
  Layout: Layout,
  Building2: Building2,
  Building: Building,
};

export default function FilterModal({ isOpen, onClose }: FilterModalProps) {
  const [selectedCategory, setSelectedCategory] = useState("cho-thue-phong-tro");
  const [selectedCity, setSelectedCity] = useState("Hồ Chí Minh");
  const [selectedDistrict, setSelectedDistrict] = useState("Quận Bình Thạnh");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 flex items-center justify-center pointer-events-none z-[101] p-4"
          >
            <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto border border-white/20">
              {/* Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between shrink-0">
                <h2 className="text-xl font-black text-slate-800 font-outfit uppercase tracking-tight">Bộ lọc</h2>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-800"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                {/* 1. Danh mục cho thuê */}
                <section>
                  <h3 className="text-[15px] font-black text-slate-800 mb-4 font-outfit uppercase tracking-tight">Danh mục cho thuê</h3>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => {
                      const Icon = CATEGORY_ICONS[cat.icon] || Home;
                      const isActive = selectedCategory === cat.slug;
                      return (
                        <button
                          key={cat.slug}
                          onClick={() => setSelectedCategory(cat.slug)}
                          className={cn(
                            "relative flex flex-col items-center justify-center gap-2 p-3 min-w-[100px] rounded-xl border-2 transition-all active:scale-95",
                            isActive 
                              ? "border-[#f60] bg-orange-50 text-[#f60]" 
                              : "border-slate-100 bg-white text-slate-500 hover:border-slate-300"
                          )}
                        >
                          <Icon className="w-6 h-6" />
                          <span className="text-[12px] font-bold text-center leading-tight">{cat.name}</span>
                          {isActive && (
                            <div className="absolute top-1 right-1 bg-[#f60] text-white rounded-bl-lg rounded-tr-md p-0.5">
                              <Check className="w-2.5 h-2.5" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 2. Lọc theo khu vực */}
                <section>
                  <h3 className="text-[15px] font-black text-slate-800 mb-4 font-outfit uppercase tracking-tight">Lọc theo khu vực</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-400 uppercase">Tỉnh thành</label>
                      <div className="relative">
                        <select 
                          value={selectedCity}
                          onChange={(e) => setSelectedCity(e.target.value)}
                          className="w-full h-12 pl-4 pr-10 rounded-xl border-2 border-slate-100 focus:border-[#f60] outline-none text-[14px] font-bold text-slate-700 appearance-none bg-white transition-all"
                        >
                          {CITIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-400 uppercase">Quận huyện</label>
                      <div className="relative">
                        <select 
                          value={selectedDistrict}
                          onChange={(e) => setSelectedDistrict(e.target.value)}
                          className="w-full h-12 pl-4 pr-10 rounded-xl border-2 border-slate-100 focus:border-[#f60] outline-none text-[14px] font-bold text-slate-700 appearance-none bg-white transition-all"
                        >
                          <option value="all">Tất cả</option>
                          {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-400 uppercase">Phường xã</label>
                      <div className="relative">
                        <select className="w-full h-12 pl-4 pr-10 rounded-xl border-2 border-slate-100 focus:border-[#f60] outline-none text-[14px] font-bold text-slate-700 appearance-none bg-white transition-all">
                          <option>Tất cả</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </section>

                {/* 3. Khoảng giá */}
                <section>
                  <h3 className="text-[15px] font-black text-slate-800 mb-4 font-outfit uppercase tracking-tight">Khoảng giá</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedPrice("all")}
                      className={cn(
                        "px-4 py-2.5 rounded-full border-2 text-[13px] font-bold transition-all active:scale-95",
                        selectedPrice === "all" ? "border-[#f60] bg-orange-50 text-[#f60]" : "border-slate-100 hover:border-slate-300 text-slate-600"
                      )}
                    >
                      Tất cả
                    </button>
                    {PRICE_RANGES.map((range) => (
                      <button
                        key={range.value}
                        onClick={() => setSelectedPrice(range.value)}
                        className={cn(
                          "px-4 py-2.5 rounded-full border-2 text-[13px] font-bold transition-all active:scale-95",
                          selectedPrice === range.value ? "border-[#f60] bg-orange-50 text-[#f60]" : "border-slate-100 hover:border-slate-300 text-slate-600"
                        )}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </section>

                {/* 4. Khoảng diện tích */}
                <section>
                  <h3 className="text-[15px] font-black text-slate-800 mb-4 font-outfit uppercase tracking-tight">Khoảng diện tích</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedArea("all")}
                      className={cn(
                        "px-4 py-2.5 rounded-full border-2 text-[13px] font-bold transition-all active:scale-95",
                        selectedArea === "all" ? "border-[#f60] bg-orange-50 text-[#f60]" : "border-slate-100 hover:border-slate-300 text-slate-600"
                      )}
                    >
                      Tất cả
                    </button>
                    {AREA_RANGES.map((range) => (
                      <button
                        key={range.value}
                        onClick={() => setSelectedArea(range.value)}
                        className={cn(
                          "px-4 py-2.5 rounded-full border-2 text-[13px] font-bold transition-all active:scale-95",
                          selectedArea === range.value ? "border-[#f60] bg-orange-50 text-[#f60]" : "border-slate-100 hover:border-slate-300 text-slate-600"
                        )}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </section>

                {/* 5. Đặc điểm nổi bật */}
                <section>
                  <h3 className="text-[15px] font-black text-slate-800 mb-4 font-outfit uppercase tracking-tight">Đặc điểm nổi bật</h3>
                  <div className="flex flex-wrap gap-2">
                    {AMENITIES.map((amenity) => (
                      <button
                        key={amenity}
                        onClick={() => toggleAmenity(amenity)}
                        className={cn(
                          "px-4 py-2.5 rounded-full border-2 text-[13px] font-bold transition-all active:scale-95",
                          selectedAmenities.includes(amenity) ? "border-[#f60] bg-orange-50 text-[#f60]" : "border-slate-100 hover:border-slate-300 text-slate-600"
                        )}
                      >
                        {amenity}
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              {/* Footer Actions */}
              <div className="p-6 border-t border-slate-100 shrink-0">
                <button 
                  onClick={onClose}
                  className="w-full py-4 bg-[#f60] hover:bg-orange-600 text-white rounded-2xl font-black text-[16px] uppercase tracking-wider transition-all active:scale-[0.98] shadow-lg shadow-orange-500/30"
                >
                  Áp dụng
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
