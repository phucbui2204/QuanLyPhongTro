"use client";

import { useState, useEffect } from "react";
import { Calculator, Users, Zap, Droplets, Receipt, ArrowRight } from "lucide-react";

interface LivingCostCalculatorProps {
  basePrice: string; // e.g. "2.3 triệu/tháng"
  electricityPrice?: string; // e.g. "3.500đ/kwh"
  waterPrice?: string; // e.g. "100.000đ/người"
  serviceFee?: string; // e.g. "150.000đ (Wifi + Rác)"
}

export default function LivingCostCalculator({
  basePrice,
  electricityPrice = "3.500",
  waterPrice = "100.000",
  serviceFee = "150.000"
}: LivingCostCalculatorProps) {
  const [people, setPeople] = useState(1);
  const [kwh, setKwh] = useState(50);
  const [total, setTotal] = useState(0);

  // Parse strings to numbers
  const parsePrice = (priceStr: string) => {
    const num = parseFloat(priceStr.replace(/[^0-9.]/g, ""));
    if (priceStr.includes("triệu")) return num * 1000000;
    return num;
  };

  const baseVal = parsePrice(basePrice);
  const elecVal = parseFloat(electricityPrice.replace(/[^0-9]/g, "")) || 3500;
  const waterVal = parseFloat(waterPrice.replace(/[^0-9]/g, "")) || 100000;
  const serviceVal = parseFloat(serviceFee.replace(/[^0-9]/g, "")) || 150000;

  useEffect(() => {
    // Basic logic: Base + (Elec * kwh) + (Water * people) + Service
    const calculated = baseVal + (elecVal * kwh) + (waterVal * people) + serviceVal;
    setTotal(calculated);
  }, [people, kwh, baseVal, elecVal, waterVal, serviceVal]);

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(num);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden group">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full -ml-32 -mb-32" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
            <Calculator className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-[20px] font-black font-outfit uppercase tracking-tight">Dự phóng Chi phí</h3>
            <p className="text-[12px] text-slate-400 font-bold uppercase tracking-widest leading-none">Ước tính hàng tháng</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-8">
            {/* Input: Number of People */}
            <div className="space-y-4">
              <label className="flex items-center justify-between text-[13px] font-black text-slate-300 uppercase tracking-tighter">
                <span className="flex items-center gap-2"><Users className="w-4 h-4 text-blue-400" /> Số người ở</span>
                <span className="text-white bg-white/10 px-3 py-1 rounded-lg border border-white/5">{people} người</span>
              </label>
              <input 
                type="range" min="1" max="5" step="1" 
                value={people} onChange={(e) => setPeople(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400 transition-all [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
              />
            </div>

            {/* Input: Kwh Electricity */}
            <div className="space-y-4">
              <label className="flex items-center justify-between text-[13px] font-black text-slate-300 uppercase tracking-tighter">
                <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-amber-400" /> Điện dự kiến</span>
                <span className="text-white bg-white/10 px-3 py-1 rounded-lg border border-white/5">{kwh} kWh</span>
              </label>
              <input 
                type="range" min="0" max="300" step="10" 
                value={kwh} onChange={(e) => setKwh(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500 hover:accent-amber-400 transition-all [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
              />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-slate-400 font-bold flex items-center gap-2"><Receipt className="w-4 h-4" /> Tiền phòng</span>
                <span className="text-white font-black">{formatCurrency(baseVal)}</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-slate-400 font-bold flex items-center gap-2"><Zap className="w-4 h-4" /> Tiền điện</span>
                <span className="text-white font-black">{formatCurrency(elecVal * kwh)}</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-slate-400 font-bold flex items-center gap-2"><Droplets className="w-4 h-4" /> Tiền nước</span>
                <span className="text-white font-black">{formatCurrency(waterVal * people)}</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
               <div className="flex flex-col">
                  <span className="text-[12px] font-black text-emerald-400 uppercase tracking-widest mb-1">Tổng cộng dự kiến:</span>
                  <span className="text-[32px] font-black text-white leading-none font-outfit">{formatCurrency(total)}</span>
                  <span className="text-[11px] text-slate-500 font-bold mt-2 italic italic italic italic italic italic italic italic italic italic italic italic italic italic italic italic italic italic italic italic">* Đã bao gồm {formatCurrency(serviceVal)} phí dịch vụ</span>
               </div>
            </div>
          </div>
        </div>

        <button className="w-full mt-10 h-14 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-2xl font-black text-[15px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:shadow-xl hover:shadow-emerald-500/20 active:scale-[0.98]">
          Gửi bảng tính cho chủ nhà <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
