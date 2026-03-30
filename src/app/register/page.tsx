"use client";

import AuthForm from "@/components/AuthForm";
import { useState } from "react";
import { HelpCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const [accountType, setAccountType] = useState("searcher");

  const inputClasses = "w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 focus:bg-white focus:border-[#f60] focus:ring-4 focus:ring-[#f60]/5 outline-none transition-all placeholder:text-slate-400 placeholder:font-medium";

  return (
    <AuthForm>
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Họ tên</label>
          <input type="text" placeholder="Nhập họ và tên" className={inputClasses} />
        </div>
        
        <div className="space-y-2">
          <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Số điện thoại</label>
          <input type="tel" placeholder="09xx xxx xxx" className={inputClasses} />
        </div>

        <div className="space-y-2">
          <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Mật khẩu</label>
          <input type="password" placeholder="••••••••" className={inputClasses} />
        </div>

        <div className="pt-2">
          <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-4 block">Loại tài khoản</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: "searcher", label: "Tìm kiếm" },
              { id: "owner", label: "Khách hàng" },
              { id: "broker", label: "Môi giới" }
            ].map((type) => (
              <label 
                key={type.id} 
                onClick={() => setAccountType(type.id)}
                className={cn(
                  "flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all",
                  accountType === type.id ? "border-[#f60] bg-orange-50 text-[#f60]" : "border-slate-100 bg-white text-slate-500 hover:border-slate-300"
                )}
              >
                <span className="font-bold text-[12px] uppercase tracking-tight">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        <button className="w-full py-4 bg-[#f60] hover:bg-[#e50] text-white font-black rounded-2xl text-[15px] uppercase tracking-wider shadow-lg shadow-orange-500/30 transition-all active:scale-[0.98] mt-4">
          Tạo tài khoản ngay
        </button>

        <div className="text-center pt-2">
            <Link href="/login" className="text-[13px] font-bold text-slate-400 hover:text-slate-600">Đã có tài khoản? <span className="text-[#f60]">Đăng nhập</span></Link>
        </div>
      </div>
    </AuthForm>
  );
}
