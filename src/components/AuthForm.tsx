"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AuthFormProps {
  children: React.ReactNode;
}

export default function AuthForm({ children }: AuthFormProps) {
  const pathname = usePathname();
  const isRegister = pathname === "/register";

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4 sm:p-6 lg:p-12 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-100/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[500px] relative z-10">
        <div className="bg-white/80 backdrop-blur-xl rounded-[32px] shadow-2xl shadow-slate-200/50 border border-white overflow-hidden">
          {/* Header Section */}
          <div className="p-8 pb-4 text-center">
             <Link href="/" className="inline-block mb-8">
               <span className="text-3xl font-black text-slate-800 font-outfit uppercase tracking-tighter">
                 Phong<span className="text-[#f60]">tro</span>123
               </span>
             </Link>
             
             {/* Tabs Toggle */}
             <div className="flex bg-slate-100/50 p-1.5 rounded-2xl mb-2">
               <Link 
                 href="/login" 
                 className={cn(
                   "flex-1 py-3 text-[14px] font-black uppercase tracking-wider rounded-xl transition-all",
                   !isRegister ? "bg-white text-slate-800 shadow-sm" : "text-slate-400 hover:text-slate-600"
                 )}
               >
                 Đăng nhập
               </Link>
               <Link 
                 href="/register" 
                 className={cn(
                   "flex-1 py-3 text-[14px] font-black uppercase tracking-wider rounded-xl transition-all",
                   isRegister ? "bg-white text-slate-800 shadow-sm" : "text-slate-400 hover:text-slate-600"
                 )}
               >
                 Đăng ký
               </Link>
             </div>
          </div>

          {/* Form Content */}
          <div className="px-8 pb-8 pt-4">
            {children}
            
            {/* Social Login Placeholder */}
            <div className="mt-8 pt-8 border-t border-slate-100">
               <div className="relative mb-8 text-center">
                  <span className="absolute inset-0 flex items-center" aria-hidden="true">
                    <span className="w-full border-t border-slate-100"></span>
                  </span>
                  <span className="relative bg-white px-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Hoặc tiếp tục với</span>
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all font-bold text-slate-600 text-[13px]">
                     <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-[10px]">f</div>
                     Facebook
                  </button>
                  <button className="flex items-center justify-center gap-3 py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all font-bold text-slate-600 text-[13px]">
                     <div className="w-5 h-5 border border-slate-100 rounded-full flex items-center justify-center text-[10px] bg-white">G</div>
                     Google
                  </button>
               </div>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="px-8 py-6 bg-slate-50/50 border-t border-white text-center">
            <p className="text-[12px] text-slate-400 font-medium">
              Bạn đồng ý với <Link href="#" className="font-bold text-slate-600 hover:underline">Điều khoản</Link> & <Link href="#" className="font-bold text-slate-600 hover:underline">Bảo mật</Link>
            </p>
          </div>
        </div>
        
        <p className="mt-8 text-center text-[13px] text-slate-400 font-medium">
           Bản quyền © 2026 Phongtro123.com
        </p>
      </div>
    </div>
  );
}
