"use client";

import Link from "next/link";
import { Globe, Share2, Video, Mail, Phone, MapPin, ChevronRight, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="container">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-black text-slate-800 font-outfit uppercase tracking-tighter">
                Phong<span className="text-[#f60]">tro</span>123
              </span>
            </Link>
            <p className="text-[14px] text-slate-500 leading-relaxed font-medium">
              Phongtro123.com - Kênh thông tin phòng trọ số 1 Việt Nam. Hỗ trợ đăng tin cho thuê phòng trọ, nhà trọ, căn hộ hiệu quả, nhanh chóng.
            </p>
            <div className="flex gap-4">
              {[Globe, Share2, Video].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-[#f60] hover:text-white transition-all shadow-sm">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[15px] font-black text-slate-800 uppercase tracking-wider mb-6 font-outfit">Về chúng tôi</h4>
            <ul className="space-y-4">
              {["Trang chủ", "Hướng dẫn đăng tin", "Bảng giá dịch vụ", "Quy định đăng tin", "Liên hệ"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-[14px] text-slate-500 hover:text-[#f60] transition-colors flex items-center gap-1 group font-medium">
                    <ChevronRight className="w-3.5 h-3.5 text-slate-200 group-hover:text-[#f60]" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-[15px] font-black text-slate-800 uppercase tracking-wider mb-6 font-outfit">Danh mục thuê</h4>
            <ul className="space-y-4">
              {["Cho thuê phòng trọ", "Cho thuê nhà nguyên căn", "Cho thuê căn hộ", "Cho thuê mặt bằng", "Tìm người ở ghép"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-[14px] text-slate-500 hover:text-[#f60] transition-colors flex items-center gap-1 group font-medium">
                    <ChevronRight className="w-3.5 h-3.5 text-slate-200 group-hover:text-[#f60]" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Newsletter */}
          <div className="space-y-6">
            <h4 className="text-[15px] font-black text-slate-800 uppercase tracking-wider mb-2 font-outfit">Hỗ trợ khách hàng</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase">Hotline 24/7</p>
                  <p className="text-[15px] font-black text-slate-800">0917 686 101</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-[#f60] group-hover:bg-[#f60] group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase">Email hỗ trợ</p>
                  <p className="text-[15px] font-black text-slate-800">support@phongtro123.com</p>
                </div>
              </div>
            </div>
            {/* Newsletter */}
            <div className="pt-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Nhập email nhận tin..."
                  className="w-full h-12 bg-slate-50 rounded-xl border border-slate-100 pl-4 pr-12 text-[13px] outline-none focus:border-[#f60] focus:bg-white transition-all font-medium"
                />
                <button className="absolute right-1 top-1 w-10 h-10 rounded-lg bg-slate-800 hover:bg-[#f60] text-white flex items-center justify-center transition-all">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-slate-400 font-medium text-center md:text-left">
            © 2026 Phongtro123.com. Bản quyền thuộc về Công ty CP Phongtro123.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="#" className="text-[13px] text-slate-400 hover:text-slate-800 font-medium">Bảo mật</Link>
            <Link href="#" className="text-[13px] text-slate-400 hover:text-slate-800 font-medium">Điều khoản</Link>
            <Link href="#" className="text-[13px] text-slate-400 hover:text-slate-800 font-medium">Liên hệ</Link>
            <Link href="#" className="text-[13px] text-slate-400 hover:text-slate-800 font-medium">Ứng dụng Mobile</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
