"use client";

import { useState } from "react";
import { 
  CreditCard, 
  Wallet, 
  QrCode, 
  History, 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight,
  ArrowUpRight,
  Copy,
  ScanLine
} from "lucide-react";
import { cn } from "@/lib/utils";

const PAYMENT_METHODS = [
  { id: "momo", name: "Ví MoMo", icon: "https://upload.wikimedia.org/wikipedia/vi/f/fe/MoMo_Logo.png", best: true },
  { id: "zalopay", name: "ZaloPay", icon: "https://upload.wikimedia.org/wikipedia/vi/7/77/ZaloPay_Logo.png", best: false },
  { id: "vnpay", name: "VNPay / VietQR", icon: "https://vnpay.vn/s1/statics.vnpay.vn/2023/6/0oxp9v6831686372091721.png", best: false },
  { id: "bank", name: "Chuyển khoản NH", icon: null, lucide: Wallet, best: false },
];

const QUICK_AMOUNTS = ["100000", "200000", "500000", "1000000", "2000000", "5000000"];

const TRANSACTIONS = [
  { id: "#TRX12345", date: "29/03/2026 10:30", amount: "+ 500.000đ", method: "Ví MoMo", status: "success" },
  { id: "#TRX12344", date: "25/03/2026 14:15", amount: "+ 200.000đ", method: "VietQR", status: "success" },
  { id: "#TRX12343", date: "20/03/2026 09:10", amount: "+ 1.000.000đ", method: "Chuyển khoản", status: "pending" },
];

export default function PaymentsPage() {
  const [amount, setAmount] = useState("500000");
  const [method, setMethod] = useState("momo");
  const [showQR, setShowQR] = useState(false);

  return (
    <div className="space-y-8">
      {/* Wallet Overview */}
      <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden shadow-2xl shadow-slate-200">
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
               <p className="text-[12px] font-black text-slate-400 uppercase tracking-widest mb-2">Số dư hiện tại</p>
               <h2 className="text-5xl font-black font-outfit text-white mb-4">500.000đ</h2>
               <div className="flex gap-4">
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/10 backdrop-blur-sm">
                     <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                     <span className="text-[12px] font-bold text-slate-300">Tài khoản chính</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/10 backdrop-blur-sm">
                     <span className="text-[12px] font-bold text-slate-300">Khuyến mãi: <span className="text-orange-400">0đ</span></span>
                  </div>
               </div>
            </div>
            <button className="px-8 py-4 bg-[#f60] hover:bg-[#e50] text-white rounded-2xl font-black text-[13px] uppercase tracking-widest transition-all shadow-xl shadow-orange-500/30 active:scale-95 flex items-center gap-2">
               <ArrowUpRight className="w-5 h-5" /> Rút tiền (Sắp có)
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Top-up Form */}
         <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
               <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-8 font-outfit flex items-center gap-3">
                  <PlusCircle className="w-6 h-6 text-[#f60]" />
                  Nạp tiền vào tài khoản
               </h3>

               <div className="space-y-8">
                  {/* Amount Selection */}
                  <div className="space-y-4">
                     <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Chọn số tiền nạp</label>
                     <div className="relative">
                        <input 
                          type="text" 
                          value={Number(amount).toLocaleString()}
                          onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ""))}
                          className="w-full h-20 bg-slate-50 border-2 border-slate-100 rounded-[24px] px-8 text-3xl font-black text-slate-800 outline-none focus:border-[#f60] focus:bg-white transition-all font-outfit"
                        />
                        <span className="absolute right-8 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">VNĐ</span>
                     </div>
                     <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                        {QUICK_AMOUNTS.map((val) => (
                           <button 
                             key={val}
                             onClick={() => setAmount(val)}
                             className={cn(
                               "py-3 rounded-xl text-[12px] font-black transition-all border-2",
                               amount === val ? "bg-[#f60] border-[#f60] text-white shadow-lg shadow-orange-100" : "bg-white border-slate-50 text-slate-500 hover:border-slate-200"
                             )}
                           >
                              {Math.floor(Number(val)/1000)}K
                           </button>
                        ))}
                     </div>
                  </div>

                  {/* Method Selection */}
                  <div className="space-y-4">
                     <label className="text-[12px] font-black text-slate-400 uppercase tracking-widest ml-1">Phương thức thanh toán</label>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {PAYMENT_METHODS.map((meth) => (
                           <button 
                             key={meth.id}
                             onClick={() => setMethod(meth.id)}
                             className={cn(
                               "flex items-center justify-between p-5 rounded-[24px] border-2 transition-all relative group",
                               method === meth.id ? "border-blue-500 bg-blue-50/30 shadow-md" : "border-slate-50 hover:border-slate-200 bg-white"
                             )}
                           >
                              <div className="flex items-center gap-4">
                                 <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                                    {meth.lucide ? <meth.lucide className="w-6 h-6 text-slate-400" /> : <img src={meth.icon!} className="w-full h-full object-contain" />}
                                 </div>
                                 <span className="text-[14px] font-black text-slate-700">{meth.name}</span>
                              </div>
                              {meth.best && <span className="bg-rose-500 text-white text-[8px] font-black px-2 py-1 rounded-full absolute -top-2 right-4 uppercase tracking-tighter">Ưu đãi +5%</span>}
                              <div className={cn(
                                "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                method === meth.id ? "bg-blue-600 border-blue-600" : "border-slate-100"
                              )}>
                                 {method === meth.id && <CheckCircle2 className="w-4 h-4 text-white" />}
                              </div>
                           </button>
                        ))}
                     </div>
                  </div>

                  <button 
                    onClick={() => setShowQR(true)}
                    className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-[15px] uppercase tracking-widest transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3 active:scale-95"
                  >
                     Tiếp tục thanh toán <ChevronRight className="w-5 h-5" />
                  </button>
               </div>
            </div>

            {/* Transaction History */}
            <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
               <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-8 font-outfit flex items-center gap-3">
                  <History className="w-6 h-6 text-slate-400" />
                  Lịch sử nạp tiền
               </h3>
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-slate-50">
                           <th className="pb-4 text-[11px] font-black text-slate-300 uppercase tracking-widest pl-2">Mã giao dịch</th>
                           <th className="pb-4 text-[11px] font-black text-slate-300 uppercase tracking-widest">Thời gian</th>
                           <th className="pb-4 text-[11px] font-black text-slate-300 uppercase tracking-widest">Phương thức</th>
                           <th className="pb-4 text-[11px] font-black text-slate-300 uppercase tracking-widest">Số tiền</th>
                           <th className="pb-4 text-[11px] font-black text-slate-300 uppercase tracking-widest text-right pr-2">Trạng thái</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                        {TRANSACTIONS.map((trx, i) => (
                           <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                              <td className="py-5 font-bold text-[13px] text-slate-600 pl-2">{trx.id}</td>
                              <td className="py-5 font-bold text-[12px] text-slate-400">{trx.date}</td>
                              <td className="py-5">
                                 <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-tighter">{trx.method}</span>
                              </td>
                              <td className="py-5 font-black text-[14px] text-emerald-500">{trx.amount}</td>
                              <td className="py-5 text-right pr-2">
                                 <span className={cn(
                                   "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                                   trx.status === "success" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-orange-50 text-orange-600 border border-orange-100"
                                 )}>
                                    {trx.status === "success" ? "Thành công" : "Chờ duyệt"}
                                 </span>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         </div>

         {/* Sidebar Stats & Info */}
         <div className="space-y-8">
            {showQR ? (
              <div className="bg-slate-900 rounded-[32px] p-8 text-white relative animate-in fade-in zoom-in duration-300">
                 <div className="text-center mb-8">
                    <QrCode className="w-12 h-12 text-[#f60] mx-auto mb-4" />
                    <h4 className="text-xl font-black uppercase tracking-tight font-outfit">Quét mã thanh toán</h4>
                    <p className="text-[12px] text-slate-400 font-bold mt-1">Sử dụng ứng dụng MoMo để quét mã</p>
                 </div>
                 
                 <div className="bg-white p-4 rounded-3xl mb-8 flex items-center justify-center aspect-square relative group">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=phongtro123_demo_payment" className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-slate-900/10 transition-all cursor-pointer">
                        <ScanLine className="w-20 h-20 text-blue-500 animate-pulse" />
                    </div>
                 </div>

                 <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center text-[13px] border-b border-white/5 pb-3">
                       <span className="text-slate-400 font-bold">Số tiền:</span>
                       <span className="text-emerald-400 font-black">{Number(amount).toLocaleString()}đ</span>
                    </div>
                    <div className="flex justify-between items-center text-[13px] border-b border-white/5 pb-3">
                       <span className="text-slate-400 font-bold">Nội dung:</span>
                       <div className="flex items-center gap-2">
                          <span className="text-white font-black truncate max-w-[100px]">PT123_NAP_500</span>
                          <button className="text-blue-400 hover:text-blue-300"><Copy className="w-4 h-4" /></button>
                       </div>
                    </div>
                 </div>

                 <button 
                  onClick={() => setShowQR(false)}
                  className="w-full py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-black text-[12px] uppercase tracking-widest transition-all"
                 >
                    Hủy giao dịch
                 </button>
              </div>
            ) : (
              <div className="bg-blue-600 rounded-[32px] p-8 text-white shadow-xl shadow-blue-200">
                 <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                    <AlertCircle className="w-8 h-8 text-white" />
                 </div>
                 <h4 className="text-xl font-black uppercase tracking-tight font-outfit mb-4">Ưu đãi nạp tiền</h4>
                 <p className="text-[14px] text-blue-100 font-medium leading-relaxed mb-6 opacity-90">Tặng ngay **5%** giá trị thẻ nạp khi thanh toán qua MoMo hoặc VietQR trong tháng 3 này.</p>
                 <ul className="space-y-4 mb-8">
                    {[
                      "Nạp tiền tự động 24/7",
                      "Duyệt tin VIP tức thì",
                      "Hỗ trợ kỹ thuật ưu tiên"
                    ].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-[13px] font-bold">
                         <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                         {feat}
                      </li>
                    ))}
                 </ul>
                 <button className="w-full py-4 bg-white text-blue-600 rounded-xl font-black text-[12px] uppercase tracking-widest hover:bg-blue-50 transition-all shadow-lg active:scale-95">Liên hệ bộ phận CSKH</button>
              </div>
            )}

            <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
               <h4 className="text-[14px] font-black text-slate-800 uppercase tracking-tight mb-6">Liên hệ hỗ trợ</h4>
               <div className="space-y-4">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-[#f60]">
                        <ScanLine className="w-5 h-5" />
                     </div>
                     <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase">Hotline 24/7</p>
                        <p className="text-[14px] font-black text-slate-800">0917 686 101</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function PlusCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12h8" />
      <path d="M12 8v8" />
    </svg>
  );
}
