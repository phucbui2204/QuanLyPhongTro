"use client";

import { X, Calendar, Clock, User, Phone, CheckCircle2, ChevronRight, Loader2, Info } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  agentName: string;
}

export default function BookingModal({ isOpen, onClose, agentName }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [bookingCode, setBookingCode] = useState("");

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setLoading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setBookingCode(`PT-${Math.floor(1000 + Math.random() * 9000)}`);
        setStep(3);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="bg-white w-full max-w-[500px] rounded-[40px] shadow-2xl relative z-10 overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">
        
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-100 flex">
           <div className={cn("h-full bg-emerald-500 transition-all duration-500", 
             step === 1 ? "w-1/3" : step === 2 ? "w-2/3" : "w-full"
           )} />
        </div>

        <div className="p-8 sm:p-10">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>

          {step === 1 && (
            <div className="space-y-8">
              <div className="space-y-2">
                <span className="text-[12px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">Bước 1: Chọn thời gian</span>
                <h3 className="text-[28px] font-black text-slate-800 font-outfit leading-tight pt-2">Hẹn lịch xem phòng</h3>
                <p className="text-[14px] text-slate-400 font-bold italic">Bạn muốn hẹn xem phòng cùng <span className="text-slate-800">{agentName}</span> vào lúc nào?</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="p-5 border-2 border-emerald-500 bg-emerald-50/30 rounded-2xl flex items-center gap-4 cursor-pointer">
                   <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-500">
                      <Calendar className="w-6 h-6" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">Ngày xem phòng</span>
                      <span className="text-[16px] font-black text-slate-700">Ngày mai, 30 Tháng 03</span>
                   </div>
                </div>
                <div className="p-5 border border-slate-100 bg-slate-50/50 rounded-2xl flex items-center gap-4 cursor-pointer hover:border-slate-300 transition-colors">
                   <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400">
                      <Clock className="w-6 h-6" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">Giờ xem phòng</span>
                      <span className="text-[16px] font-black text-slate-700">09:30 Sáng (Dự kiến)</span>
                   </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div className="space-y-2">
                <span className="text-[12px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">Bước 2: Ghi chú cá nhân</span>
                <h3 className="text-[28px] font-black text-slate-800 font-outfit leading-tight pt-2">Thông tin liên hệ</h3>
              </div>

              <div className="space-y-4">
                <div className="relative">
                   <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                   <input 
                     type="text" 
                     placeholder="Họ và tên của bạn"
                     className="w-full h-14 bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all shadow-inner"
                   />
                </div>
                <div className="relative">
                   <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                   <input 
                     type="tel" 
                     placeholder="Số điện thoại"
                     className="w-full h-14 bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all shadow-inner"
                   />
                </div>
                <textarea 
                   placeholder="Lời nhắn cho chủ nhà (Ví dụ: Tôi muốn xem thêm nhà vệ sinh...)"
                   className="w-full h-32 bg-slate-50 border border-slate-100 rounded-2xl p-4 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all resize-none shadow-inner"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="py-10 text-center space-y-8 animate-in fly-in-bottom duration-500">
               <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-emerald-200">
                  <CheckCircle2 className="w-12 h-12 text-white" />
               </div>
               <div className="space-y-3">
                  <h3 className="text-[28px] font-black text-slate-800 font-outfit">Đã gửi yêu cầu!</h3>
                  <p className="text-[15px] font-bold text-slate-400">Chủ nhà <span className="text-slate-800">{agentName}</span> sẽ liên hệ lại với bạn trong vòng 15-30 phút tới.</p>
               </div>
               <div className="p-6 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                  <span className="text-[12px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 block">Mã số lịch hẹn</span>
                  <span className="text-[32px] font-black text-slate-900 font-outfit tracking-tighter">{bookingCode}</span>
               </div>
               <div className="flex items-center justify-center gap-2 text-[12px] text-blue-500 font-bold italic">
                  <Info className="w-4 h-4" /> Vui lòng lưu lại mã số này để đối soát
               </div>
            </div>
          )}

          {step < 3 && (
            <button 
               onClick={handleNext}
               disabled={loading}
               className="w-full mt-10 h-16 bg-slate-900 hover:bg-black text-white rounded-2xl flex items-center justify-center gap-3 font-black text-[16px] uppercase tracking-[0.1em] transition-all hover:shadow-2xl shadow-slate-200 active:scale-95 disabled:bg-slate-300"
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  {step === 1 ? "Tiếp tục thông tin" : "Xác nhận gửi yêu cầu"}
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          )}

          {step === 3 && (
            <button 
              onClick={onClose}
              className="w-full mt-10 h-16 bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white rounded-2xl flex items-center justify-center gap-3 font-black text-[16px] uppercase tracking-[0.1em] transition-all active:scale-95"
            >
              Đóng và quay lại
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
