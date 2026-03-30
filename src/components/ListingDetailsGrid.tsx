"use client";

import { MapPin } from "lucide-react";

interface ListingDetailsGridProps {
  address: string;
  details: {
    label: string;
    value: React.ReactNode;
  }[];
  description: string;
}

export default function ListingDetailsGrid({ address, details, description }: ListingDetailsGridProps) {
  return (
    <div className="space-y-10">
      {/* Address Block */}
      <div className="space-y-4">
        <h2 className="text-[18px] font-bold text-slate-800 font-outfit uppercase tracking-tight">Vị trí & địa chỉ</h2>
        <div className="flex items-start gap-2 text-[15px] text-slate-600 font-medium">
          <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <span>Địa chỉ: {address}</span>
        </div>
      </div>

      {/* Details Table */}
      <div className="overflow-hidden rounded-xl border border-slate-100">
        <table className="w-full text-[14px]">
          <tbody>
            {details.map((detail, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                <td className="py-3.5 px-6 font-medium text-slate-400 w-1/3 border-b border-slate-50">{detail.label}</td>
                <td className="py-3.5 px-6 font-bold text-slate-600 border-b border-slate-50">{detail.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Description Block */}
      <div className="space-y-4">
        <h2 className="text-[18px] font-bold text-slate-800 font-outfit uppercase tracking-tight">Thông tin mô tả</h2>
        <div className="text-[15px] text-slate-600 leading-relaxed space-y-4 whitespace-pre-wrap">
          {description}
        </div>
      </div>
    </div>
  );
}
