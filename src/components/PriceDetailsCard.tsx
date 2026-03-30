"use client";

import { Wallet, Zap, Droplets, BellRing, Info } from "lucide-react";

interface PriceDetailsCardProps {
  deposit?: string;
  electricityPrice?: string;
  waterPrice?: string;
  serviceFee?: string;
}

export default function PriceDetailsCard({ 
  deposit = "Liên hệ", 
  electricityPrice = "Theo giá nhà nước", 
  waterPrice = "Theo giá nhà nước", 
  serviceFee = "Miễn phí" 
}: PriceDetailsCardProps) {
  const items = [
    { label: "Tiền đặt cọc", value: deposit, icon: Wallet, color: "bg-blue-50 text-blue-600" },
    { label: "Tiền điện", value: electricityPrice, icon: Zap, color: "bg-amber-50 text-amber-600" },
    { label: "Tiền nước", value: waterPrice, icon: Droplets, color: "bg-cyan-50 text-cyan-600" },
    { label: "Phí dịch vụ", value: serviceFee, icon: BellRing, color: "bg-purple-50 text-purple-600" },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-[18px] font-black text-slate-800 font-outfit uppercase tracking-tight flex items-center gap-2">
          <div className="w-1.5 h-6 bg-emerald-500 rounded-full" />
          Chi phí & Dịch vụ
        </h3>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
          <Info className="w-3.5 h-3.5" /> Minh bạch 100%
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-50 bg-slate-50/30 hover:bg-white hover:border-slate-200 hover:shadow-md transition-all group">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.color} group-hover:scale-110 transition-transform`}>
              <item.icon className="w-6 h-6" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[12px] font-bold text-slate-400 uppercase tracking-tighter">{item.label}</span>
              <span className="text-[15px] font-black text-slate-700 truncate">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
      
      <p className="mt-6 text-[12px] text-slate-400 italic flex items-start gap-2 leading-normal">
        <span className="text-emerald-500 font-bold">*</span>
        Lưu ý: Các chi phí trên mang tính chất tham khảo tại thời điểm đăng tin. Vui lòng xác nhận lại với chủ nhà khi liên hệ.
      </p>
    </div>
  );
}
