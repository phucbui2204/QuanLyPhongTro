"use client";

import AuthForm from "@/components/AuthForm";
import Link from "next/link";

export default function LoginPage() {
  const inputClasses = "w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 focus:bg-white focus:border-[#f60] focus:ring-4 focus:ring-[#f60]/5 outline-none transition-all placeholder:text-slate-400 placeholder:font-medium";

  return (
    <AuthForm>
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Số điện thoại</label>
          <input type="tel" placeholder="Nhập số điện thoại của bạn" className={inputClasses} />
        </div>

        <div className="space-y-2">
          <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Mật khẩu</label>
          <input type="password" placeholder="••••••••" className={inputClasses} />
        </div>

        <button className="w-full py-4 bg-[#f60] hover:bg-[#e50] text-white font-black rounded-2xl text-[15px] uppercase tracking-wider shadow-lg shadow-orange-500/30 transition-all active:scale-[0.98] mt-4">
          Đăng nhập ngay
        </button>

        <div className="flex items-center justify-between text-[13px] font-bold pt-2">
            <Link href="#" className="text-slate-400 hover:text-slate-600">Quên mật khẩu?</Link>
            <Link href="/register" className="text-[#f60] hover:text-[#e50] font-black">Chưa có tài khoản?</Link>
        </div>
      </div>
    </AuthForm>
  );
}
