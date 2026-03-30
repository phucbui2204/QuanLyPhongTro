"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function IntroStats() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden mb-6">
      <div className="p-8 text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-4 font-outfit uppercase">
          CHO THUÊ PHÒNG TRỌ, NHÀ TRỌ
        </h2>
        <div className={`text-[14px] text-slate-600 leading-relaxed text-left space-y-4 ${!isExpanded && "line-clamp-6"}`}>
          <p>
            Khi có nhu cầu <span className="text-[#0056b3] font-bold">thuê phòng trọ</span>, chắc hẳn bạn sẽ băn khoăn với hàng loạt câu hỏi như: 
            <i> "Không biết bắt đầu từ đâu? Sợ bị mất cọc oan vì những phòng trọ 'ảo'? Tìm mãi nhưng không ra phòng ưng ý?..."</i>
          </p>
          <p>
            Đừng quá lo lắng, vì <span className="font-bold">Phongtro123.com</span> chính là giải pháp tối ưu dành cho những vấn đề đó. 
            Nơi bạn có thể <span className="font-bold">tìm phòng trọ</span> mà không cần lẩn lộn khắp nơi, chỉ cần vài cú nhấp chuột là tìm thấy ngay một nơi ở tiềm năng.
          </p>
          <h3 className="font-bold text-slate-800 text-[15px] pt-2">Giới thiệu về Phongtro123.com</h3>
          <p>
            <span className="font-bold">Phongtro123.com là kênh thông tin Phòng trọ số 1 Việt Nam</span>, một nền tảng chuyên biệt về cho thuê phòng trọ, nhà trọ lớn nhất hiện nay.
            Được ra đời năm 2015 với 10 năm không ngừng phát triển, Phongtro123.com xây dựng cho mình hơn <span className="font-bold text-slate-800">80.236 tin đăng riêng</span> về phòng trọ và trên <span className="font-bold text-slate-800">200.000 tin đăng</span> ở tất cả chuyên mục.
            Tổng lượng user đăng ký tại website là <span className="font-bold text-slate-800">130.000+ người</span> trong đó có cả chính chủ và môi giới, cùng với hơn <span className="font-bold text-slate-800">3 triệu lượt truy cập mỗi tháng</span>.
            Xứng đáng là cầu nối tốt nhất giữa người thuê và người cho thuê, giúp tiết kiệm tối đa thời gian, công sức và tiền bạc của cả 2 bên.
          </p>
        </div>
        
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-6 px-6 py-2 bg-[#f2f2f2] hover:bg-slate-200 text-[#0056b3] rounded-full text-[13px] font-bold transition-colors flex items-center gap-2 mx-auto"
        >
          {isExpanded ? "Thu gọn" : "Xem thêm"}
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Stats Section */}
      <div className="bg-[#f8f9fa] border-t border-slate-100 p-8">
        <h3 className="text-lg font-bold text-slate-800 mb-8 text-center font-outfit">Tại sao lại chọn PhongTro123.com?</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Chủ nhà & Môi giới", value: "130.000+" },
            { label: "Tin đăng", value: "200.000+" },
            { label: "Tin đăng/ngày", value: "1.000+" },
            { label: "Lượt xem/tháng", value: "3.000.000+" },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm text-center">
              <div className="text-xl font-black text-slate-800 mb-1">{stat.value}</div>
              <div className="text-[12px] font-medium text-slate-500 uppercase tracking-tight">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
