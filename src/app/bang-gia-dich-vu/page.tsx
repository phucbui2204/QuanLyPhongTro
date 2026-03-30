"use client";

import PricingTable from "@/components/PricingTable";
import VIPIllustration from "@/components/VIPIllustration";
import TestimonialGrid from "@/components/TestimonialGrid";
import IntroStats from "@/components/IntroStats";
import SupportCTA from "@/components/SupportCTA";
import { useState } from "react";
import { AlertCircle, ChevronRight, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function PricingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    { q: "Tin VIP Nổi bật là gì?", a: "Là gói tin cao cấp nhất, nằm trên tất cả các tin khác, gắn 5 sao vàng và có kích thước hiển thị lớn nhất." },
    { q: "Làm sao để thanh toán?", a: "Bạn có thể thanh toán qua chuyển khoản, ví điện tử (Momo, ZaloPay) hoặc thẻ cào điện thoại trực tiếp trên hệ thống." },
    { q: "Tin đăng bao lâu thì hiển thị?", a: "Các gói tin VIP sẽ được hệ thống tự động duyệt và hiển thị ngay lập tức 24/7." },
    { q: "Tôi có thể sửa tin sau khi đăng không?", a: "Có, bạn có thể chỉnh sửa nội dung tin đăng bất cứ lúc nào trong Dashboard của mình." }
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <div className="container py-12">
        <div className="text-center mb-16 max-w-[800px] mx-auto">
          <Breadcrumbs items={[{ label: "Bảng giá dịch vụ" }]} />
          <h1 className="text-4xl sm:text-6xl font-black text-slate-800 mb-6 font-outfit uppercase tracking-tighter mt-8">Bảng giá tin đăng</h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[13px] mb-8">Nâng tầm giá trị - Chốt khách nhanh hơn</p>
          <div className="flex items-center justify-center gap-4">
             <div className="h-[1px] w-12 bg-slate-200" />
             <p className="text-slate-400 font-medium italic text-[14px]">Cập nhật: 29/03/2026</p>
             <div className="h-[1px] w-12 bg-slate-200" />
          </div>
        </div>

        <div className="mb-32">
          <PricingTable />
          <div className="mt-12 p-8 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
             <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 shrink-0">
                <AlertCircle className="w-6 h-6" />
             </div>
             <p className="text-[14px] text-slate-500 font-medium leading-relaxed">
                <strong>Lưu ý:</strong> Các tin VIP sẽ được hiển thị ngay sau khi khách hàng đăng tin mà không cần chờ kiểm duyệt. Tin đăng sẽ được kiểm duyệt nội dung sau 5-10 phút.
             </p>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="mb-32">
           <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tight font-outfit">Câu hỏi thường gặp</h2>
              <div className="w-20 h-1.5 bg-[#f60] mx-auto mt-4 rounded-full" />
           </div>
           
           <div className="max-w-[800px] mx-auto space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden transition-all shadow-sm hover:shadow-md">
                   <button 
                     onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                     className="w-full p-6 text-left flex items-center justify-between"
                   >
                      <span className="text-[15px] font-black text-slate-800 uppercase tracking-tight">{faq.q}</span>
                      <div className={cn("w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center transition-transform", activeFaq === i && "rotate-180 bg-slate-900 text-white")}>
                         <ChevronRight className={cn("w-4 h-4", activeFaq === i ? "rotate-90" : "")} />
                      </div>
                   </button>
                   {activeFaq === i && (
                     <div className="px-6 pb-6 text-[14px] text-slate-500 font-medium leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                        {faq.a}
                     </div>
                   )}
                </div>
              ))}
           </div>
        </section>

        <section className="bg-slate-900 rounded-[48px] p-8 sm:p-20 text-white relative overflow-hidden mb-20 shadow-2xl shadow-slate-300">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
           <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="max-w-[500px]">
                 <h2 className="text-3xl sm:text-5xl font-black mb-6 leading-tight font-outfit uppercase tracking-tighter">Sẵn sàng để đưa tin của bạn lên Top?</h2>
                 <p className="text-slate-400 font-medium text-lg leading-relaxed mb-8">Hơn 500.000 người đã sử dụng Phongtro123 để tìm kiếm khách hàng nhanh chóng và hiệu quả.</p>
                 <div className="flex flex-wrap gap-4">
                    <button className="px-10 py-4 bg-[#f60] hover:bg-[#e50] text-white rounded-2xl font-black text-[13px] uppercase tracking-widest transition-all shadow-xl shadow-orange-500/30 active:scale-95">Bắt đầu ngay</button>
                    <button className="px-10 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-black text-[13px] uppercase tracking-widest transition-all">Liên hệ tư vấn</button>
                 </div>
              </div>
               <div className="w-full lg:w-1/3 aspect-square bg-white/5 rounded-[40px] flex items-center justify-center border border-white/10 backdrop-blur-3xl shadow-2xl">
                 <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                       <PlusCircle className="w-10 h-10 text-[#f60]" />
                    </div>
                    <p className="text-4xl font-black font-outfit mb-2">1.2k+</p>
                    <p className="text-[13px] font-bold text-slate-400 uppercase tracking-widest">Tin VIP mới mỗi ngày</p>
                 </div>
              </div>
           </div>
        </section>
      </div>

      <div className="mt-20">
        <SupportCTA />
      </div>
    </div>
  );
}
