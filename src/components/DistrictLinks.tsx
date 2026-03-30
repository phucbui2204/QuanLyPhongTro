"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

const districts = [
  "Cho thuê nhà Quận 1", "Cho thuê nhà Quận 2", "Cho thuê nhà Quận 3", "Cho thuê nhà Quận 4",
  "Cho thuê nhà Quận 5", "Cho thuê nhà Quận 6", "Cho thuê nhà Quận 7", "Cho thuê nhà Quận 8",
  "Cho thuê nhà Quận 9", "Cho thuê nhà Quận 10", "Cho thuê nhà Quận 11", "Cho thuê nhà Quận 12",
  "Cho thuê nhà Bình Thạnh", "Cho thuê nhà Bình Tân", "Cho thuê nhà Gò Vấp", "Cho thuê nhà Phú Nhuận",
  "Cho thuê nhà Tân Bình", "Cho thuê nhà Tân Phú", "Cho thuê nhà Thủ Đức", "Cho thuê nhà Bình Chánh"
];

export default function DistrictLinks() {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-8">
      <h2 className="text-[18px] font-bold text-slate-800 font-outfit uppercase tracking-tight mb-8">Xem theo quận huyện khác</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-6">
        {districts.map((district, idx) => (
          <Link 
            key={idx} 
            href={`/cho-thue-nha-${district.toLowerCase().replace(/ /g, '-').replace('cho-thue-nha-', '')}`} 
            className="flex items-center gap-2 text-[14px] font-bold text-[#f73859] hover:text-[#f60] transition-colors group"
          >
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#f60] transition-colors" />
            {district}
          </Link>
        ))}
      </div>
    </div>
  );
}
