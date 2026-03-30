"use client";

import { useState } from "react";
import { Star, ThumbsUp, MessageSquare, Camera, MoreHorizontal, User, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const REVIEWS = [
  {
    id: 1,
    user: "Hoàng Minh",
    avatar: null,
    rating: 5,
    date: "2 ngày trước",
    content: "Phòng rất sạch sẽ, chủ nhà thân thiện. Khu vực an ninh tốt, gần chợ và bến xe buýt. Rất đáng tiền!",
    likes: 12,
    images: ["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=200&h=150"],
    isVerified: true
  },
  {
    id: 2,
    user: "Thanh Trúc",
    avatar: null,
    rating: 4,
    date: "1 tuần trước",
    content: "Phòng đẹp như hình, điện nước tính giá nhà nước nên khá rẻ. Tuy nhiên hẻm hơi nhỏ chút.",
    likes: 5,
    images: [],
    isVerified: true
  }
];

export default function ReviewSystem() {
  const [activeTab, setActiveTab] = useState("latest");
  const [rating, setRating] = useState(0);

  return (
    <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
       {/* Overall Rating Header */}
       <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row items-center gap-12 bg-slate-50/30">
          <div className="text-center">
             <div className="text-6xl font-black text-slate-800 font-outfit leading-none mb-2">4.8</div>
             <div className="flex justify-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                   <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
             </div>
             <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">128 Đánh giá</p>
          </div>
          
          <div className="flex-1 space-y-3 w-full max-w-[400px]">
             {[5, 4, 3, 2, 1].map((s, i) => (
                <div key={s} className="flex items-center gap-4">
                   <span className="text-[12px] font-black text-slate-400 w-4">{s}</span>
                   <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-amber-400 rounded-full" 
                        style={{ width: `${[85, 10, 3, 2, 0][i]}%` }}
                      />
                   </div>
                   <span className="text-[12px] font-bold text-slate-400 w-8">{[85, 10, 3, 2, 0][i]}%</span>
                </div>
             ))}
          </div>

          <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-[13px] uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-200 active:scale-95">
             Viết đánh giá
          </button>
       </div>

       {/* Tabs & Filters */}
       <div className="p-4 border-b border-slate-50 flex items-center justify-between">
          <div className="flex gap-2">
             {["latest", "highest", "images"].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-5 py-2 rounded-xl text-[12px] font-black uppercase tracking-tight transition-all",
                    activeTab === tab ? "bg-white text-blue-600 shadow-sm border border-slate-100" : "text-slate-400 hover:text-slate-600"
                  )}
                >
                   {tab === "latest" ? "Mới nhất" : tab === "highest" ? "Đánh giá cao" : "Có hình ảnh"}
                </button>
             ))}
          </div>
          <button className="text-slate-300 hover:text-slate-600 p-2"><MoreHorizontal className="w-5 h-5" /></button>
       </div>

       {/* Review List */}
       <div className="divide-y divide-slate-50">
          {REVIEWS.map((review) => (
             <div key={review.id} className="p-8 group hover:bg-slate-50/30 transition-colors">
                <div className="flex gap-6">
                   <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-400 shrink-0">
                      {review.avatar || <User className="w-6 h-6" />}
                   </div>
                   <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                         <div>
                            <div className="flex items-center gap-2 mb-1">
                               <h4 className="text-[15px] font-black text-slate-800">{review.user}</h4>
                               {review.isVerified && <CheckCircle className="w-4 h-4 text-emerald-500 fill-emerald-50" />}
                            </div>
                            <div className="flex gap-0.5">
                               {Array.from({ length: 5 }).map((_, i) => (
                                  <Star key={i} className={cn("w-3 h-3", i < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-100")} />
                               ))}
                            </div>
                         </div>
                         <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{review.date}</span>
                      </div>
                      <p className="text-[14px] text-slate-600 leading-relaxed font-medium mb-4">{review.content}</p>
                      
                      {review.images.length > 0 && (
                        <div className="flex gap-3 mb-6">
                           {review.images.map((img, i) => (
                              <div key={i} className="w-24 h-20 rounded-xl overflow-hidden border border-slate-100 group-hover:scale-105 transition-transform duration-500">
                                 <img src={img} className="w-full h-full object-cover" />
                              </div>
                           ))}
                        </div>
                      )}

                      <div className="flex items-center gap-6">
                         <button className="flex items-center gap-2 text-[12px] font-black text-slate-400 hover:text-blue-600 transition-colors">
                            <ThumbsUp className="w-4 h-4" /> Hữu ích ({review.likes})
                         </button>
                         <button className="flex items-center gap-2 text-[12px] font-black text-slate-400 hover:text-blue-600 transition-colors">
                            <MessageSquare className="w-4 h-4" /> Phản hồi
                         </button>
                      </div>
                   </div>
                </div>
             </div>
          ))}
       </div>

       {/* Footer CTA */}
       <div className="p-8 bg-slate-50/50 text-center">
          <button className="text-[13px] font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest transition-colors">Xem tất cả đánh giá</button>
       </div>
    </div>
  );
}
