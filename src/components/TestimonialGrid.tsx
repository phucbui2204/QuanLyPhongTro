"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Chú Kim Phú",
    stars: 5,
    text: "Tôi hài lòng với dịch vụ đăng tin cho thuê phòng trọ trên website phongtro123.com. Giao diện dễ sử dụng và nhanh chóng giúp tôi tạo tin đăng một cách thuận tiện. Chỉ sau vài ngày, tôi đã nhận được nhiều lượt quan tâm và cuộc gọi từ người tìm phòng. Đặc biệt, đội ngũ hỗ trợ rất nhiệt tình và phản hồi nhanh chóng khi tôi cần giúp đỡ. Rất đáng để khuyên dùng!"
  },
  {
    name: "Chị Ngọc Anh",
    stars: 5,
    text: "Website phongtro123.com cho phép đăng tải thông tin cho thuê cực kỳ đơn giản và tối đã thử. Việc đăng hình ảnh thông tin phòng trọ lên trang web đã giúp khu trọ tôi có nhiều sinh viên tới thuê. Tôi đánh giá rất cao website và hình thức quảng cáo này. Tôi tin rằng Phongtro123.com sẽ ngày càng phát triển và trở thành địa chỉ tin cậy hàng đầu cho thị trường cho thuê phòng trọ tại Việt Nam."
  },
  {
    name: "Anh Nam",
    stars: 5,
    text: "Một điểm mà tôi đặc biệt thích ở Phongtro123.com là cộng đồng người dùng tích cực của trang web. Tôi đã kết nối được với rất nhiều người thuê tiềm năng và tìm được người ở phù hợp chỉ trong thời gian ngắn. Nếu có một điều tôi muốn đề xuất, đó là có thể bổ sung thêm tính năng lọc tin đăng theo một số tiêu chí cụ thể hơn, như diện tích phòng, loại hình phòng trọ, vv. Điều này sẽ giúp nền tảng ngày càng hoàn thiện hơn."
  },
  {
    name: "Cô Phạm Hằng",
    stars: 5,
    text: "So với các hình thức quảng cáo truyền thống, đăng tin trên Phongtro123.com giúp tôi tiết kiệm được rất nhiều chi phí mà vẫn đạt hiệu quả quả cao. Việc đăng tin, quản lý thông tin phòng trọ trên Phongtro123.com cũng vô cùng đơn giản, ngay cả với những người không quá rành về công nghệ như tôi."
  },
  {
    name: "Chị Dung",
    stars: 5,
    text: "Vào 2 năm trước, sau đại dịch Covid vào thời điểm thành phố mở cửa trở lại, người lao động đổ về lại thành phố rất đông, rất nhiều người tìm kiếm phòng trọ, tuy nhiên nhà trọ của tôi lại không được quảng cáo nên rất ít người biết đến và thuê, số lượng chỉ tăng lên 2 - 3 phòng. May mắn sau khi lướt tìm kiếm thông tin cho thuê phòng trọ tôi đã tìm thấy website phongtro123.com cho phép đăng tin cho thuê phòng trọ một cách nhanh chóng và rất đơn giản."
  },
  {
    name: "Chị Thảo Trang",
    stars: 5,
    text: "Tôi đã tìm được một người thuê rất phù hợp chỉ sau vài ngày đăng tin. So với các trang web khác mà tôi đã từng sử dụng, Phongtro123.com có giao diện thân thiện hơn và dễ sử dụng hơn rất nhiều. Nếu có thể, tôi muốn Phongtro123.com bổ sung thêm tính năng lọc tin nhắn, giúp tôi dễ dàng quản lý các cuộc trò chuyện với nhiều người thuê khác nhau."
  }
];

export default function TestimonialGrid() {
  return (
    <section className="py-20 bg-[#f8f9fa]">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-[32px] font-bold text-slate-800 mb-4 font-outfit">Khách hàng nói về chúng tôi</h2>
          <p className="text-[15px] text-slate-500">Sự hài lòng của khách hàng là động lực phát triển của Phongtro123.com</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=random`} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-[15px] font-bold text-slate-800">{item.name}</h4>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className="w-3 h-3 fill-[#ffd43b] text-[#ffd43b]" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[14px] text-slate-500 leading-relaxed italic">
                "{item.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
