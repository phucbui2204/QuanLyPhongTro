"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Calendar, 
  User, 
  Clock, 
  Share2, 
  ChevronRight, 
  Bookmark,
  MessageSquare,
  Globe,
  Send
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import SupportCTA from "@/components/SupportCTA";
import IntroStats from "@/components/IntroStats";

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  // Mock blog content
  const blog = {
    title: "Top 5 khu vực thuê trọ Hà Nội đáng sống nhất trong năm 2026",
    category: "TIN TỨC THỊ TRƯỜNG",
    author: "Ban Quản Trị",
    date: "29/03/2026",
    readTime: "5 phút đọc",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Việc tìm kiếm một căn phòng trọ ưng ý tại Hà Nội chưa bao giờ là dễ dàng. Với sự phát triển không ngừng của hạ tầng giao thông và các khu đô thị mới, bản đồ thuê trọ 2026 có nhiều thay đổi đáng chú ý.",
    content: `
      <p>Hà Nội, trái tim của cả nước, luôn là điểm đến hấp dẫn đối với sinh viên và người lao động. Tuy nhiên, cùng với sự phát triển kinh tế, áp lực về nhà ở cũng ngày càng gia tăng. Trong bài viết này, Phongtro123 sẽ cùng bạn điểm qua 5 khu vực đáng sống nhất để thuê trọ tại Hà Nội năm 2026.</p>
      
      <h3>1. Quận Cầu Giấy - Thủ phủ của sinh viên và văn phòng</h3>
      <p>Với hệ thống các trường đại học lớn như ĐHQG Hà Nội, Học viện Báo chí và Tuyên truyền, cùng hàng loạt tòa nhà văn phòng tại khu vực Duy Tân, Cầu Giấy vẫn giữ vững ngôi vương. Ưu điểm nổi bật nhất chính là tiện ích đầy đủ từ chợ, siêu thị đến các khu vui chơi giải trí.</p>
      
      <h3>2. Quận Nam Từ Liêm - Hiện đại và thoáng đãng</h3>
      <p>Nhờ vào việc phát triển hạ tầng tại khu vực Mỹ Đình, Nam Từ Liêm đang trở thành lựa chọn hàng đầu cho những ai yêu thích không gian sống hiện đại. Các căn hộ dịch vụ và phòng trọ cao cấp tại đây thường có diện tích lớn hơn và giá thành hợp lý hơn khu vực trung tâm.</p>
      
      <h3>3. Quận Đống Đa - Vị trí trung tâm thuận tiện</h3>
      <p>Nếu bạn làm việc tại các khu vực lõi như Hoàn Kiếm hay Hai Bà Trưng nhưng muốn tìm nơi ở có giá "dễ thở" hơn một chút, Đống Đa là sự lựa chọn tuyệt vời. Mật độ dân cư cao đồng nghĩa với việc bạn sẽ có mọi thứ trong tầm tay.</p>
      
      <h3>4. Quận Long Biên - Không gian xanh và yên tĩnh</h3>
      <p>Với việc các cây cầu mới hoàn thành, việc di chuyển từ Long Biên vào phố cổ chỉ mất 15-20 phút. Đây là khu vực lý tưởng cho những ai muốn tách biệt khỏi sự ồn ào, khói bụi của nội thành.</p>
      
      <h3>5. Quận Hà Đông - Giá rẻ và chất lượng ổn định</h3>
      <p>Tuyến đường sắt trên cao Cát Linh - Hà Đông đã thay đổi hoàn toàn thói quen đi lại của cư dân nơi đây. Thuê trọ tại Hà Đông giúp bạn tiết kiệm được một khoản chi phí đáng kể trong khi vẫn đảm bảo chất lượng cuộc sống.</p>
      
      <blockquote>
        Việc chọn đúng khu vực thuê trọ không chỉ giúp bạn tiết kiệm chi phí mà còn ảnh hưởng trực tiếp đến năng suất làm việc và chất lượng cuộc sống hàng ngày.
      </blockquote>
      
      <p>Hy vọng với những gợi ý trên, bạn sẽ sớm tìm được cho mình một chốn đi về ưng ý tại thủ đô Hà Nội. Đừng quên theo dõi Phongtro123.com để cập nhật những tin tức mới nhất về thị trường bất động sản nhé!</p>
    `
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-20">
      <div className="container py-4">
        <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: blog.title }]} />
        
        <div className="flex flex-col lg:flex-row gap-12 mt-8">
          {/* Main Article Content */}
          <article className="flex-1 min-w-0">
             <div className="bg-white rounded-[48px] overflow-hidden shadow-sm border border-slate-100">
                {/* Article Header Image */}
                <div className="relative w-full aspect-[21/9]">
                   <img src={blog.image} className="w-full h-full object-cover" alt={blog.title} />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                   <div className="absolute top-8 left-8">
                      <span className="px-4 py-2 bg-[#f60] text-white rounded-xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-orange-500/30">
                        {blog.category}
                      </span>
                   </div>
                </div>

                <div className="p-8 sm:p-12 lg:p-16">
                   <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 mb-8 leading-tight font-outfit uppercase tracking-tighter">
                      {blog.title}
                   </h1>

                   <div className="flex flex-wrap items-center gap-6 mb-12 pb-8 border-b border-slate-50 italic">
                      <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-[10px] text-white font-black">P</div>
                         <span className="text-[13px] font-bold text-slate-500">{blog.author}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 text-[13px] font-medium">
                         <Calendar className="w-4 h-4" />
                         <span>{blog.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 text-[13px] font-medium">
                         <Clock className="w-4 h-4" />
                         <span>{blog.readTime}</span>
                      </div>
                      <div className="ml-auto flex items-center gap-3">
                         <button className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all"><Share2 className="w-4 h-4" /></button>
                         <button className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-orange-500 transition-all"><Bookmark className="w-4 h-4" /></button>
                      </div>
                   </div>

                   {/* Article Content Area */}
                   <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-[1.8]">
                      <div dangerouslySetInnerHTML={{ __html: blog.content }} className="blog-content-renderer" />
                   </div>

                   {/* Tags & Action Bar */}
                   <div className="mt-16 pt-8 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-6">
                      <div className="flex flex-wrap gap-2">
                         {["Thuê phòng trọ", "Hà Nội", "2026", "Kinh nghiệm"].map(tag => (
                           <Link key={tag} href="#" className="px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-[12px] font-bold text-slate-500 transition-all uppercase tracking-tight">#{tag}</Link>
                         ))}
                      </div>
                      <div className="flex items-center gap-4">
                         <span className="text-[13px] font-bold text-slate-400 uppercase tracking-widest hidden sm:block">Chia sẻ bài viết:</span>
                         <div className="flex gap-2">
                           <button className="w-10 h-10 bg-[#1877f2] text-white rounded-xl flex items-center justify-center hover:scale-110 transition-transform"><Globe className="w-5 h-5" /></button>
                           <button className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:scale-110 transition-transform"><Send className="w-5 h-5" /></button>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Comments Section Placeholder */}
             <div className="mt-12 bg-white rounded-[48px] p-8 sm:p-12 border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                   <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight font-outfit">Bình luận</h3>
                   <div className="flex items-center gap-2 text-slate-400 font-bold text-[14px]">
                      <MessageSquare className="w-5 h-5" />
                      0 bình luận
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-slate-100 shrink-0" />
                   <div className="flex-1">
                      <textarea placeholder="Viết bình luận của bạn..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-[14px] font-medium outline-none focus:bg-white focus:border-blue-500 transition-all resize-none min-h-[100px]" />
                      <button className="mt-4 px-8 py-3 bg-slate-900 text-white rounded-xl font-black text-[12px] uppercase tracking-widest active:scale-95 shadow-lg shadow-slate-200">Gửi bình luận</button>
                   </div>
                </div>
             </div>
          </article>

          {/* Sidebar */}
          <aside className="w-full lg:w-[350px] shrink-0 space-y-8">
             {/* Top Trending Posts */}
             <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight font-outfit mb-8 border-b border-slate-50 pb-4">Bài viết nổi bật</h3>
                <div className="space-y-6">
                   {[1, 2, 3].map(i => (
                     <Link key={i} href="#" className="flex gap-4 group">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                           <img src={`https://images.unsplash.com/photo-151291${17774080 + i}-9991f1c4c750?auto=format&fit=crop&q=80&w=200`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="min-w-0">
                           <h4 className="text-[14px] font-black text-slate-800 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">Cẩm nang trang trí phòng trọ siêu đẹp 2026</h4>
                           <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Tin tức thị trường</span>
                        </div>
                     </Link>
                   ))}
                </div>
             </div>

             {/* Newsletter Sidebar Widget */}
             <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[40px] text-white shadow-xl shadow-blue-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <h3 className="text-xl font-black uppercase tracking-tight mb-4 relative z-10 font-outfit">Đăng ký nhận tin</h3>
                <p className="text-[13px] text-blue-100 mb-6 font-medium leading-relaxed relative z-10">Cập nhật những tin tức mới nhất về thị trường BĐS và mẹo thuê trọ hữu ích.</p>
                <div className="space-y-3 relative z-10">
                   <input type="email" placeholder="Email của bạn" className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-2xl text-sm placeholder:text-blue-200 outline-none focus:bg-white focus:text-slate-800 transition-all font-bold" />
                   <button className="w-full py-4 bg-white text-blue-600 rounded-2xl font-black text-[12px] uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all shadow-lg active:scale-95">Đăng ký ngay</button>
                </div>
             </div>
             
             <div className="bg-slate-900 text-white rounded-[40px] p-8">
                <IntroStats />
             </div>
          </aside>
        </div>

        <div className="mt-20">
           <SupportCTA />
        </div>
      </div>
      
      <style jsx global>{`
        .blog-content-renderer h3 {
          font-size: 1.5rem;
          font-weight: 900;
          color: #1e293b;
          margin-top: 2.5rem;
          margin-bottom: 1.5rem;
          font-family: var(--font-outfit);
          letter-spacing: -0.025em;
          text-transform: uppercase;
        }
        .blog-content-renderer p {
          margin-bottom: 1.5rem;
        }
        .blog-content-renderer blockquote {
          border-left: 6px solid #f60;
          padding: 24px 32px;
          background: #f8fafc;
          border-radius: 0 24px 24px 0;
          font-style: italic;
          font-weight: 700;
          color: #1e293b;
          margin: 3rem 0;
          font-size: 1.25rem;
        }
      `}</style>
    </div>
  );
}
