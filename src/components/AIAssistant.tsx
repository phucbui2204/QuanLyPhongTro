"use client";

import { useState } from "react";
import { Sparkles, Wand2, Check, RefreshCw, AlertCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface AIAssistantProps {
  currentTitle?: string;
  currentDescription?: string;
  onApply: (title: string, description: string) => void;
}

export default function AIAssistant({ currentTitle, currentDescription, onApply }: AIAssistantProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestion, setSuggestion] = useState<{ title: string; desc: string } | null>(null);

  const generateSuggestion = () => {
    setIsGenerating(true);
    // Mocking AI generation
    setTimeout(() => {
      setSuggestion({
        title: "✨ SIÊU PHẨM PHÒNG TRỌ CAO CẤP - FULL NỘI THẤT - GIÁ RẺ NHẤT KHU VỰC ✨",
        desc: "🚀 BẠN ĐANG TÌM KIẾM MỘT KHÔNG GIAN SỐNG ĐẲNG CẤP? \n\n📍 Vị trí đắc địa: Ngay trung tâm, giao thông thuận tiện.\n✅ Full nội thất: Giường, tủ, máy lạnh, tủ lạnh, máy giặt riêng.\n🛡️ An ninh tuyệt đối: Khóa vân tay, camera 24/7, giờ giấc tự do.\n⚡ Tiết kiệm chi phí: Điện nước giá dân, wifi tốc độ cao miễn phí.\n\n📞 LIÊN HỆ NGAY ĐỂ NHẬN ƯU ĐÃI THÁNG NÀY!"
      });
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-[32px] p-8 border border-indigo-100 shadow-xl shadow-indigo-100/30 overflow-hidden relative">
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/40 rounded-full blur-3xl" />
      
      <div className="flex items-center gap-4 mb-8">
         <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-300">
            <Sparkles className="w-6 h-6 animate-pulse" />
         </div>
         <div>
            <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight font-outfit">AI Assistant Phongtro123</h3>
            <p className="text-[12px] text-indigo-500 font-bold uppercase tracking-widest">Tối ưu hóa tin đăng chuẩn SEO 🚀</p>
         </div>
      </div>

      {!suggestion ? (
        <div className="space-y-6">
           <p className="text-[13px] text-slate-500 font-medium leading-relaxed">
              Bạn đang gặp khó khăn trong việc viết tiêu đề và mô tả? Hãy để AI của chúng tôi giúp bạn tạo ra những nội dung thu hút khách hàng nhất!
           </p>
           <button 
             onClick={generateSuggestion}
             disabled={isGenerating}
             className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[12px] uppercase tracking-widest transition-all shadow-xl shadow-indigo-300 active:scale-95 flex items-center justify-center gap-2"
           >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Đang phân tích và tạo nội dung...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Bắt đầu tạo nội dung ngay
                </>
              )}
           </button>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Tiêu đề gợi ý</label>
              <div className="p-4 bg-white rounded-2xl border border-indigo-100 text-[14px] font-black text-slate-800 leading-snug">
                 {suggestion.title}
              </div>
           </div>
           
           <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Mô tả gợi ý</label>
              <div className="p-4 bg-white rounded-2xl border border-indigo-100 text-[13px] font-medium text-slate-600 leading-relaxed whitespace-pre-wrap">
                 {suggestion.desc}
              </div>
           </div>

           <div className="flex gap-3">
              <button 
                onClick={() => setSuggestion(null)}
                className="flex-1 py-4 bg-white border border-indigo-100 text-indigo-600 rounded-2xl font-black text-[12px] uppercase tracking-widest hover:bg-indigo-50 transition-all"
              >
                 Thử lại
              </button>
              <button 
                onClick={() => onApply(suggestion.title, suggestion.desc)}
                className="flex-1 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black text-[12px] uppercase tracking-widest transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2"
              >
                 <Check className="w-4 h-4" /> Áp dụng ngay
              </button>
           </div>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-indigo-100/50 flex items-center gap-3">
         <AlertCircle className="w-4 h-4 text-indigo-400" />
         <span className="text-[11px] text-indigo-400 font-bold uppercase tracking-tighter">AI có thể tạo ra lỗi. Vui lòng kiểm tra kỹ trước khi đăng tin.</span>
      </div>
    </div>
  );
}
