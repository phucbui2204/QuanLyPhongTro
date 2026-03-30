"use client";

import { 
  CheckCircle2, 
  Wind, 
  Wifi, 
  Clock, 
  ShieldCheck, 
  Home, 
  XCircle,
  Zap,
  Droplets,
  Tv,
  Refrigerator,
  UtensilsCrossed,
  ParkingCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Feature {
  label: string;
  icon: React.ElementType;
}

const FEATURE_MAP: Record<string, React.ElementType> = {
  "Kệ bếp": UtensilsCrossed,
  "Không chung chủ": Home,
  "Giờ giấc tự do": Clock,
  "Camera an ninh": ShieldCheck,
  "Chỗ để xe": ParkingCircle,
  "Wifi tốc độ cao": Wifi,
  "Máy lạnh": Wind,
  "Tủ lạnh": Refrigerator,
  "Tivi": Tv,
  "Điện nước giá nhà nước": Zap,
  "Có gác": Home,
  "Thang máy": Home, // Should use a better icon if available
  "Bảo vệ 24/24": ShieldCheck,
};

interface ListingFeaturesProps {
  amenities?: string[];
}

export default function ListingFeatures({ amenities = [] }: ListingFeaturesProps) {
  // If no amenities provided, use a default set for demo
  const displayAmenities = amenities.length > 0 ? amenities : [
    "Kệ bếp", "Không chung chủ", "Giờ giấc tự do", "Camera an ninh", "Chỗ để xe", "Wifi tốc độ cao"
  ];

  return (
    <div className="space-y-6 pt-8 border-t border-slate-100">
      <div className="flex items-center gap-3">
        <h2 className="text-[20px] font-black text-slate-800 font-outfit uppercase tracking-tight">Nổi bật</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6">
        {displayAmenities.map((label, idx) => (
          <div key={idx} className="flex items-center gap-2.5 text-[15px] font-bold text-slate-700 hover:text-emerald-600 transition-colors cursor-default group">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 group-hover:scale-110 transition-transform" />
            <span className="leading-tight">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
