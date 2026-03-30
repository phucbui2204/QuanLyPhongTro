"use client";

import { Scale, Check, X, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyRulesProps {
  rules?: string[];
}

export default function PropertyRules({ rules = [] }: PropertyRulesProps) {
  if (!rules || rules.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-[18px] font-black text-slate-800 font-outfit uppercase tracking-tight flex items-center gap-2">
          <div className="w-1.5 h-6 bg-rose-500 rounded-full" />
          Quy định & Nội quy
        </h3>
        <ShieldAlert className="w-5 h-5 text-rose-500 opacity-50" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12">
        {rules.map((rule, idx) => {
          const isNegative = rule.toLowerCase().includes("không") || rule.toLowerCase().includes("hạn chế");
          
          return (
            <div key={idx} className="flex items-center gap-3 py-1 group">
               <div className={cn(
                 "w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                 isNegative ? "bg-rose-50 text-rose-500" : "bg-emerald-50 text-emerald-600"
               )}>
                 {isNegative ? <X className="w-4 h-4" /> : <Check className="w-4 h-4" />}
               </div>
               <span className="text-[14px] font-bold text-slate-600 group-hover:text-slate-900 transition-colors">
                 {rule}
               </span>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
         <div className="flex gap-3">
            <Scale className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <p className="text-[13px] text-slate-500 leading-relaxed italic">
              Việc tuân thủ nội quy giúp đảm bảo môi trường sống văn minh, an toàn cho tất cả cư dân trong tòa nhà.
            </p>
         </div>
      </div>
    </div>
  );
}
