"use client";

import { Phone, MessageSquare, ShieldAlert } from "lucide-react";

export default function ListingContactFooter({ agentName, phone }: { agentName: string, phone: string }) {
  return (
    <div className="space-y-10">
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-8">
        <h2 className="text-[18px] font-bold text-slate-800 font-outfit uppercase tracking-tight mb-8">Thông tin liên hệ</h2>
        
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-50 flex items-center justify-center relative shrink-0">
                    <div className="w-12 h-20 bg-[#ff7b7b] rounded-t-full mt-4"></div>
                    <div className="absolute top-5 w-8 h-8 bg-[#ffcc92] rounded-full border-2 border-white"></div>
                </div>
                <div>
                    <h4 className="text-[18px] font-bold text-slate-800">{agentName}</h4>
                    <p className="text-[13px] text-slate-400 font-medium">Đã tham gia: 09/04/2023</p>
                </div>
            </div>

            <div className="flex flex-wrap gap-4 flex-1 justify-center md:justify-start">
                <button className="px-8 py-3 bg-[#16c784] hover:bg-[#13ae73] text-white rounded-lg flex items-center justify-center gap-3 font-black text-[18px] transition-transform active:scale-95 shadow-md">
                    <Phone className="w-5 h-5 fill-white" />
                    {phone}
                </button>
                <button className="px-8 py-3 bg-[#0056b3] hover:bg-[#004494] text-white rounded-lg flex items-center justify-center gap-3 font-bold text-[16px] transition-transform active:scale-95 shadow-md">
                    <MessageSquare className="w-5 h-5 fill-white" />
                    Nhắn Zalo
                </button>
            </div>
        </div>

        {/* Warning Box */}
        <div className="mt-10 bg-[#fff9f3] border border-orange-100 rounded-xl p-6 flex gap-4">
            <ShieldAlert className="w-6 h-6 text-orange-400 shrink-0" />
            <div className="space-y-3">
                <p className="text-[13px] text-slate-700 leading-relaxed">
                    <span className="font-bold underline">Lưu ý:</span> Chỉ đặt cọc xác định được chủ nhà và có thảo luận biên nhận rõ ràng. Kiểm tra mọi điều khoản và yêu cầu liệt kê tất cả chi phí hàng tháng vào hợp đồng. <span className="text-blue-500 font-bold hover:underline cursor-pointer">Xem thêm</span>
                </p>
                <p className="text-[13px] text-slate-500 italic">
                    Mọi thông tin liên quan đến tin đăng này chỉ mang tính chất tham khảo. Nếu bạn thấy tin đăng này không đúng hoặc có dấu hiệu lừa đảo, <span className="text-blue-500 font-bold hover:underline cursor-pointer">hãy phản hồi với chúng tôi.</span>
                </p>
            </div>
        </div>
      </div>

      {/* Keywords */}
      <div className="space-y-4">
        <h2 className="text-[18px] font-bold text-slate-800 font-outfit uppercase tracking-tight">Tìm kiếm theo từ khóa</h2>
        <div className="flex flex-wrap gap-3">
            {["Cho thuê nhà Quận 12", "Cho thuê nhà Hồ Chí Minh"].map(kw => (
              <button key={kw} className="px-5 py-2.5 bg-white border border-slate-100 rounded-full text-[14px] font-bold text-blue-600 hover:bg-blue-50 transition-colors shadow-sm">
                 {kw}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
