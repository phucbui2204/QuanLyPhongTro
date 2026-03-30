"use client";

import AIAssistant from "@/components/AIAssistant";
import { useState } from "react";
import { 
  MapPin, 
  Info, 
  Camera, 
  CreditCard, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  CheckCircle2,
  AlertCircle,
  Upload,
  Star,
  Image as ImageIcon,
  Map as MapIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import Breadcrumbs from "@/components/Breadcrumbs";

// Define steps
const STEPS = [
  { id: 1, title: "Địa chỉ", icon: MapPin },
  { id: 2, title: "Thông tin", icon: Info },
  { id: 3, title: "Hình ảnh", icon: Camera },
  { id: 4, title: "Gói tin", icon: CreditCard },
  { id: 5, title: "Xem trước", icon: CheckCircle2 },
];

export default function PostListingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    city: "",
    district: "",
    ward: "",
    street: "",
    address: "",
    category: "cho-thue-phong-tro",
    title: "",
    description: "",
    price: "",
    area: "",
    target: "Tất cả",
    images: [] as string[],
    package: "VIP_3"
  });

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-20">
      <div className="container py-4">
        <Breadcrumbs items={[{ label: "Đăng tin mới" }]} />
        
        <div className="max-w-[1000px] mx-auto mt-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Sidebar - Stepper */}
            <aside className="w-full lg:w-[280px] shrink-0">
               <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm sticky top-8">
                  <h2 className="text-[15px] font-black text-slate-800 uppercase tracking-wider mb-8 font-outfit">Tiến trình đăng tin</h2>
                  <div className="space-y-6 relative">
                    <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-100" />
                    {STEPS.map((step) => {
                      const Icon = step.icon;
                      const isActive = currentStep === step.id;
                      const isCompleted = currentStep > step.id;
                      
                      return (
                        <div key={step.id} className="relative flex items-center gap-4 group">
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all font-black text-[14px]",
                            isActive ? "bg-[#f60] text-white shadow-lg shadow-orange-200 scale-110" : 
                            isCompleted ? "bg-[#16c784] text-white" : "bg-white border-2 border-slate-100 text-slate-300"
                          )}>
                            {isCompleted ? <Check className="w-5 h-5" /> : step.id}
                          </div>
                          <span className={cn(
                            "text-[14px] font-black uppercase tracking-tight transition-all",
                            isActive ? "text-slate-800" : isCompleted ? "text-[#16c784]" : "text-slate-300"
                          )}>
                            {step.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>
               </div>
            </aside>

            {/* Main Content - Form Area */}
            <main className="flex-1 min-w-0">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50">
                  <h1 className="text-2xl font-black text-slate-800 font-outfit uppercase tracking-tight">
                    {STEPS.find(s => s.id === currentStep)?.title}
                  </h1>
                  <p className="text-[13px] text-slate-400 font-bold mt-1">Vui lòng điền đầy đủ thông tin để tin đăng được duyệt nhanh hơn.</p>
                </div>

                <div className="p-8">
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Tỉnh / Thành phố</label>
                          <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-[#f60] transition-all appearance-none cursor-pointer">
                            <option>-- Chọn Tỉnh/Thành --</option>
                            <option>Hồ Chí Minh</option>
                            <option>Hà Nội</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Quận / Huyện</label>
                          <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-[#f60] transition-all appearance-none cursor-pointer">
                            <option>-- Chọn Quận/Huyện --</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Địa chỉ chính xác</label>
                        <input 
                          type="text" 
                          placeholder="Số nhà, tên đường..."
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-[#f60] transition-all"
                        />
                      </div>
                      <div className="w-full aspect-video bg-slate-50 rounded-[32px] overflow-hidden border border-slate-100 flex flex-col items-center justify-center relative group">
                         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&h=450')] bg-cover bg-center opacity-20 grayscale group-hover:grayscale-0 transition-all duration-700" />
                         <div className="relative z-10 text-center p-8">
                            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-slate-200/50 group-hover:scale-110 transition-transform">
                               <MapIcon className="w-10 h-10 text-[#f60]" />
                            </div>
                            <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-2">Bản đồ vị trí</h3>
                            <p className="text-[13px] text-slate-400 font-bold max-w-[280px]">Vui lòng hoàn tất thông tin địa chỉ phía trên để xem vị trí chính xác trên bản đồ.</p>
                         </div>
                         <div className="absolute bottom-6 left-6 right-6">
                            <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/50 flex items-center justify-between">
                               <div className="flex items-center gap-3">
                                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                  <span className="text-[12px] font-black text-slate-600 uppercase tracking-tight">GPS Signal Active</span>
                               </div>
                               <button className="text-[11px] font-black text-blue-600 uppercase tracking-widest hover:underline">Chỉnh sửa vị trí</button>
                            </div>
                         </div>
                      </div>
                    </div>
                  )}

                   {currentStep === 2 && (
                    <div className="space-y-8">
                       <AIAssistant 
                         currentTitle={formData.title} 
                         currentDescription={formData.description}
                         onApply={(t: string, d: string) => setFormData(prev => ({ ...prev, title: t, description: d }))}
                       />

                       <div className="space-y-6">
                          <div className="space-y-2">
                             <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Tiêu đề tin đăng</label>
                             <input 
                               type="text" 
                               value={formData.title}
                               onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                               placeholder="Ví dụ: Cho thuê phòng trọ Quận 1 giá rẻ, gần Đại học..."
                               className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-[#f60] transition-all"
                             />
                             <p className="text-[11px] text-slate-400 font-medium italic ml-1">Tối thiểu 30 ký tự, tối đa 120 ký tự</p>
                          </div>
                          <div className="space-y-2">
                             <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Nội dung mô tả</label>
                             <textarea 
                               rows={8}
                               value={formData.description}
                               onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                               placeholder="Mô tả chi tiết về phòng trọ của bạn (Tiện nghi, an ninh, điện nước...)"
                               className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-[#f60] transition-all resize-none"
                             />
                          </div>
                       </div>
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Giá cho thuê (đồng/tháng)</label>
                            <input 
                              type="text" 
                              value={formData.price}
                              onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                              placeholder="2.000.000" 
                              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-[#f60] transition-all" 
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Diện tích (m²)</label>
                            <input 
                              type="text" 
                              value={formData.area}
                              onChange={(e) => setFormData(prev => ({ ...prev, area: e.target.value }))}
                              placeholder="20" 
                              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-[#f60] transition-all" 
                            />
                          </div>
                       </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-8">
                      <div className="w-full p-12 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl text-center group hover:border-[#f60] transition-all cursor-pointer">
                         <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                            <Upload className="w-10 h-10 text-[#f60]" />
                         </div>
                         <h3 className="text-lg font-black text-slate-800 mb-2 uppercase tracking-tight">Thêm hình ảnh / Video</h3>
                         <p className="text-sm text-slate-400 font-bold mb-8">Kéo thả file vào đây hoặc click để chọn từ máy tính</p>
                         <button className="px-8 py-3 bg-slate-800 text-white font-black rounded-xl text-[12px] uppercase tracking-widest hover:bg-black transition-all">Chọn ảnh từ máy</button>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="aspect-square bg-slate-100 rounded-2xl relative overflow-hidden group">
                             <div className="absolute inset-0 flex items-center justify-center">
                               <ImageIcon className="w-8 h-8 text-slate-200" />
                             </div>
                             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                               <button className="text-white text-[11px] font-black uppercase tracking-widest">Xóa</button>
                             </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100 flex gap-4">
                        <AlertCircle className="w-6 h-6 text-blue-500 shrink-0" />
                        <div className="text-[13px] text-blue-600 leading-relaxed font-medium">
                          <strong>Lưu ý:</strong> Tin đăng có ít nhất 3 hình ảnh đẹp sẽ thu hút người xem hơn 50%. Hãy upload ảnh thật của căn phòng để đạt hiệu quả cao nhất.
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 4 && (
                    <div className="space-y-8">
                      <div className="grid grid-cols-1 gap-4">
                         {[
                           { id: "VIP_HOT", name: "Tin VIP Nổi Bật", price: "2.000đ / ngày", color: "bg-rose-500", shadow: "shadow-rose-100", stars: 5 },
                           { id: "VIP_1", name: "Tin VIP 1", price: "1.500đ / ngày", color: "bg-pink-500", shadow: "shadow-pink-100", stars: 4 },
                           { id: "VIP_2", name: "Tin VIP 2", price: "1.000đ / ngày", color: "bg-orange-500", shadow: "shadow-orange-100", stars: 3 },
                           { id: "VIP_3", name: "Tin VIP 3", price: "500đ / ngày", color: "bg-blue-500", shadow: "shadow-blue-100", stars: 2 },
                         ].map((pkg) => (
                           <label 
                             key={pkg.id}
                             className={cn(
                               "relative flex flex-col sm:flex-row items-center justify-between p-6 rounded-3xl border-2 transition-all cursor-pointer group hover:shadow-xl",
                               formData.package === pkg.id ? "border-[#f60] bg-orange-50/30" : "border-slate-100 hover:border-slate-200"
                             )}
                             onClick={() => setFormData(prev => ({ ...prev, package: pkg.id }))}
                           >
                             <div className="flex items-center gap-6">
                               <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl", pkg.color, pkg.shadow)}>
                                  <Star className="w-8 h-8 fill-white" />
                               </div>
                               <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <h3 className="text-[16px] font-black text-slate-800 uppercase tracking-tight">{pkg.name}</h3>
                                    <div className="flex gap-0.5">
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} className={cn("w-3 h-3", i < pkg.stars ? "fill-amber-400 text-amber-400" : "text-slate-200")} />
                                      ))}
                                    </div>
                                  </div>
                                  <p className="text-[13px] font-bold text-slate-500">{pkg.price}</p>
                               </div>
                             </div>
                             
                             <div className="mt-4 sm:mt-0">
                                <div className={cn(
                                  "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                  formData.package === pkg.id ? "border-[#f60] bg-[#f60]" : "border-slate-200"
                                )}>
                                   {formData.package === pkg.id && <Check className="w-3.5 h-3.5 text-white" />}
                                </div>
                             </div>
                           </label>
                         ))}
                      </div>
                    </div>
                  )}
                  {currentStep === 5 && (
                    <div className="space-y-8">
                       <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-center gap-6">
                          <div className="w-16 h-16 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                             <CheckCircle2 className="w-8 h-8" />
                          </div>
                          <div>
                             <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Kiểm tra lại tin đăng của bạn</h3>
                             <p className="text-[13px] text-slate-500 font-medium">Đây là cách tin đăng của bạn sẽ hiển thị với người tìm kiếm.</p>
                          </div>
                       </div>
                       
                       <div className="border border-slate-100 rounded-[32px] p-8 space-y-6">
                          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                             <h4 className="text-2xl font-black text-slate-800 font-outfit uppercase tracking-tight">{formData.title || "Chưa có tiêu đề"}</h4>
                             <span className="px-4 py-2 bg-rose-500 text-white text-[11px] font-black rounded-full uppercase tracking-widest">{formData.package}</span>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-slate-50">
                             <div>
                                <p className="text-[11px] font-black text-slate-400 uppercase mb-1">Giá thuê</p>
                                <p className="text-lg font-black text-[#f60]">{formData.price || "2.000.000"}đ</p>
                             </div>
                             <div>
                                <p className="text-[11px] font-black text-slate-400 uppercase mb-1">Diện tích</p>
                                <p className="text-lg font-black text-slate-800">{formData.area || "20"} m²</p>
                             </div>
                             <div>
                                <p className="text-[11px] font-black text-slate-400 uppercase mb-1">Khu vực</p>
                                <p className="text-lg font-black text-slate-800">{formData.city || "Hồ Chí Minh"}</p>
                             </div>
                             <div>
                                <p className="text-[11px] font-black text-slate-400 uppercase mb-1">Ngày hết hạn</p>
                                <p className="text-lg font-black text-slate-800">10 ngày tới</p>
                             </div>
                          </div>
                          <div>
                             <p className="text-[13px] text-slate-600 leading-relaxed font-medium line-clamp-3">{formData.description || "Chưa có mô tả..."}</p>
                          </div>
                       </div>
                    </div>
                  )}
                </div>

                <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <button 
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className={cn(
                      "flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-[14px] uppercase tracking-widest transition-all",
                      currentStep === 1 ? "text-slate-300 pointer-events-none" : "text-slate-600 hover:bg-white hover:shadow-sm"
                    )}
                  >
                    <ChevronLeft className="w-5 h-5" /> Quay lại
                  </button>
                  
                  <button 
                    onClick={nextStep}
                    className="flex items-center gap-2 px-10 py-4 bg-[#f60] hover:bg-[#e50] text-white rounded-2xl font-black text-[14px] uppercase tracking-widest shadow-lg shadow-orange-500/30 transition-all active:scale-95"
                  >
                    {currentStep === 5 ? "Xác nhận & Đăng tin" : "Tiếp theo"} <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              {/* Help Box */}
              <div className="mt-8 p-8 bg-slate-900 rounded-[32px] text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                 <div className="relative z-10 flex flex-col sm:flex-row items-center gap-8">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                       <AlertCircle className="w-8 h-8 text-[#f60]" />
                    </div>
                    <div>
                       <h3 className="text-xl font-black uppercase tracking-tight mb-2 font-outfit">Hỗ trợ đăng tin nhanh?</h3>
                       <p className="text-[14px] text-slate-400 font-medium leading-relaxed">Nếu bạn gặp khó khăn trong quá trình đăng tin, vui lòng gọi ngay hotline để nhân viên chúng tôi hỗ trợ bạn miễn phí.</p>
                    </div>
                    <div className="shrink-0 text-center sm:text-right">
                       <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1">Hotline 24/7</p>
                       <p className="text-2xl font-black text-[#f60] font-outfit">0917 686 101</p>
                    </div>
                 </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
