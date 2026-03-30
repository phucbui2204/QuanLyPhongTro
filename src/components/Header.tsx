"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserCircle, PlusCircle, Search, Menu, Heart, UserPlus, LogIn, SlidersHorizontal, MapPin, Bell, Moon, Sun, ChevronDown, Globe, CreditCard, Check, LayoutDashboard } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = useState("light");
  const [lang, setLang] = useState("VI");
  const [currency, setCurrency] = useState("VND");
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const savedRef = useRef<HTMLDivElement>(null);

  // Initialize theme from storage or system
  useEffect(() => {
    const savedTheme = localStorage.getItem("phongtro123-theme") || "system";
    setTheme(savedTheme);
  }, []);

  // Handle theme changes
  useEffect(() => {
    const applyTheme = (currentTheme: string) => {
      let themeToApply = currentTheme;
      if (currentTheme === "system") {
        themeToApply = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
      document.documentElement.setAttribute("data-theme", themeToApply);
      localStorage.setItem("phongtro123-theme", currentTheme);
    };

    applyTheme(theme);

    // Listen for system changes if set to system
    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => applyTheme("system");
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [theme]);

  const notifications = [
    { id: 1, title: "Phòng trọ Quận 1 vừa giảm giá 500k!", time: "2 phút trước", type: "price", isRead: false },
    { id: 2, title: "Có 5 tin cho thuê mới tại khu vực của bạn.", time: "1 giờ trước", type: "new", isRead: false },
    { id: 3, title: "Tài khoản của bạn đã được xác minh thành công.", time: "3 giờ trước", type: "system", isRead: true },
    { id: 4, title: "Ưu đãi: Giảm 20% phí đăng tin VIP tuần này.", time: "1 ngày trước", type: "promo", isRead: true },
  ];

  const savedItems = [
    { id: 1, title: "Phòng trọ cao cấp trung tâm Quận 1 full nội thất", price: "5.5 triệu/tháng", area: "25m²", image: "/images/listing/room-1.png", slug: "phong-tro-q1" },
    { id: 2, title: "Căn hộ mini ban công rộng tại Bình Thạnh", price: "4.2 triệu/tháng", area: "30m²", image: "/images/listing/room-2.png", slug: "can-ho-binh-thanh" },
    { id: 3, title: "Nhà nguyên căn 2 lầu diện tích lớn Gò Vấp", price: "12 triệu/tháng", area: "80m²", image: "/images/listing/room-3.png", slug: "nha-nguyen-can-go-vap" },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
      if (themeRef.current && !themeRef.current.contains(event.target as Node)) {
        setIsThemeOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
      if (savedRef.current && !savedRef.current.contains(event.target as Node)) {
        setIsSavedOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === "light" ? "dark" : "light");

  const menuItems = [
    { id: "map-search", label: "Tìm kiếm Bản đồ", href: "/tim-kiem-ban-do" },
    { id: "phong-tro", label: "Phòng trọ", href: "/cho-thue-phong-tro" },
    { id: "nha-nguyen-can", label: "Nhà nguyên căn", href: "/cho-thue-nha-nguyen-can" },
    { id: "can-ho-chung-cu", label: "Căn hộ chung cư", href: "/cho-thue-can-ho" },
    { id: "o-ghep", label: "Ở ghép", href: "/tim-nguoi-o-ghep" },
    { id: "mat-bang", label: "Mặt bằng", href: "/cho-thue-mat-bang" },
    { id: "blog", label: "Blog", href: "/blog" },
    { id: "bang-gia", label: "Bảng giá dịch vụ", href: "/bang-gia-dich-vu" },
  ];

  return (
    <div className="flex flex-col w-full bg-background transition-colors duration-500">
      {/* Top Header Bar */}
      <div className="border-b border-border py-4">
        <div className="container flex items-center justify-between gap-4">
          {/* Logo Section */}
          <Link href="/" className="flex flex-col shrink-0">
            <h1 className="text-2xl font-black text-primary leading-none tracking-tighter uppercase font-outfit">
              PHONGTRO<span className="text-foreground">123.COM</span>
            </h1>
            <p className="text-[10px] font-medium text-muted-foreground mt-1 uppercase tracking-tight">
              Kênh thông tin phòng trọ số 1 Việt Nam
            </p>
          </Link>

          <div className="hidden lg:flex flex-1 max-w-xl items-center gap-2">
            <Link href="/tim-kiem-ban-do" className="flex items-center gap-2 px-5 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-full text-sm font-bold transition-all">
              <MapPin className="w-4 h-4" />
              Bản đồ
            </Link>
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Tìm kiếm khu vực, tên đường..." 
                className="w-full bg-muted border border-border/50 focus:bg-card focus:border-primary/50 focus:ring-4 focus:ring-primary/5 rounded-full py-2.5 pl-11 pr-5 text-sm font-medium text-foreground transition-all outline-none"
              />
            </div>
          </div>

          {/* User Links */}
          <div className="flex items-center gap-5">
            {/* Language & Region Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-muted hover:bg-muted/80 rounded-full border border-border transition-all group"
              >
                <div className="w-5 h-5 rounded-full overflow-hidden border border-border">
                  <span className="text-[12px] flex items-center justify-center h-full font-bold bg-background">
                    {lang === "VI" ? "🇻🇳" : "🇺🇸"}
                  </span>
                </div>
                <span className="text-[11px] font-black text-foreground uppercase tracking-tighter">{lang} · {currency}</span>
                <ChevronDown className={cn("w-3 h-3 text-muted-foreground group-hover:text-foreground transition-transform", isLangOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-3 w-64 bg-card rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-border p-4 z-[100]"
                  >
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                          <Globe className="w-3 h-3" /> Chọn ngôn ngữ
                        </p>
                        <div className="grid grid-cols-1 gap-1">
                          {[
                            { code: "VI", name: "Tiếng Việt", flag: "🇻🇳" },
                            { code: "EN", name: "English", flag: "🇺🇸" }
                          ].map((item) => (
                            <button
                              key={item.code}
                              onClick={() => { setLang(item.code); setIsLangOpen(false); }}
                              className={cn(
                                "flex items-center justify-between px-3 py-2.5 rounded-xl transition-all",
                                lang === item.code ? "bg-primary/10 text-primary font-bold" : "hover:bg-muted text-foreground/80"
                              )}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-base">{item.flag}</span>
                                <span className="text-[13px]">{item.name}</span>
                              </div>
                              {lang === item.code && <Check className="w-3.5 h-3.5" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border/50">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                          <CreditCard className="w-3 h-3" /> Tài chính & Vùng
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { code: "VND", name: "VN Đồng", symbol: "₫" },
                            { code: "USD", name: "US Dollar", symbol: "$" }
                          ].map((item) => (
                            <button
                              key={item.code}
                              onClick={() => { setCurrency(item.code); setIsLangOpen(false); }}
                              className={cn(
                                "flex flex-col items-start px-3 py-2 rounded-xl border transition-all",
                                currency === item.code 
                                  ? "bg-primary/10 border-primary/30 text-primary outline outline-1 outline-primary/20 font-bold" 
                                  : "border-border hover:border-primary/30 text-foreground/60"
                              )}
                            >
                              <span className="text-[12px] font-black uppercase tracking-tighter">{item.code}</span>
                              <span className="text-[10px] opacity-70">{item.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle Dropdown */}
            <div className="relative" ref={themeRef}>
              <motion.button 
                onClick={() => setIsThemeOpen(!isThemeOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 bg-muted hover:bg-muted/80 rounded-full border border-border text-muted-foreground hover:text-primary transition-all relative"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={theme}
                    initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.5, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === "light" ? <Sun className="w-5 h-5" /> : theme === "dark" ? <Moon className="w-5 h-5" /> : <SlidersHorizontal className="w-5 h-5" />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>

              <AnimatePresence>
                {isThemeOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-3 w-52 bg-card rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-border p-2 z-[100]"
                  >
                    {[
                      { id: "light", name: "Giao diện sáng", icon: Sun, color: "text-amber-500" },
                      { id: "dark", name: "Giao diện tối", icon: Moon, color: "text-blue-500" },
                      { id: "system", name: "Theo hệ thống", icon: SlidersHorizontal, color: "text-muted-foreground" }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => { setTheme(item.id); setIsThemeOpen(false); }}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all",
                          theme === item.id ? "bg-primary/10 text-primary font-bold" : "hover:bg-muted text-foreground/80"
                        )}
                      >
                        <item.icon className={cn("w-4.5 h-4.5", theme === item.id ? "text-primary" : item.color)} />
                        <span className="text-[13px]">{item.name}</span>
                        {theme === item.id && <Check className="w-3.5 h-3.5 ml-auto" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notification Center */}
            <div className="relative" ref={notifRef}>
              <motion.button 
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                whileHover={{ rotate: [0, -10, 10, -10, 10, 0] }}
                className="relative group p-2.5 bg-muted hover:bg-muted/80 rounded-full border border-border text-muted-foreground hover:text-primary transition-all hidden sm:block"
              >
                <Bell className="w-5 h-5" />
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-secondary-foreground text-[10px] font-black rounded-full flex items-center justify-center border-2 border-background shadow-sm"
                >
                  2
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {isNotifOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-3 w-80 bg-card rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-border overflow-hidden z-[100]"
                  >
                    <div className="p-4 border-b border-border/50 flex items-center justify-between bg-muted/30">
                      <h4 className="text-[14px] font-black text-foreground uppercase tracking-tight">Thông báo</h4>
                      <button className="text-[11px] font-bold text-primary hover:underline">Đã đọc tất cả</button>
                    </div>
                    <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                      {notifications.map((n) => (
                        <button 
                          key={n.id}
                          className={cn(
                            "w-full p-4 flex gap-3 text-left hover:bg-muted/50 transition-colors border-b border-border/50 last:border-0",
                            !n.isRead && "bg-primary/5"
                          )}
                        >
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                            n.type === "price" ? "bg-emerald-500/10 text-emerald-500" :
                            n.type === "new" ? "bg-primary/10 text-primary" :
                            n.type === "system" ? "bg-slate-500/10 text-slate-500" : "bg-amber-500/10 text-amber-500"
                          )}>
                             <Bell className="w-4.5 h-4.5" />
                          </div>
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <p className={cn("text-[13px] leading-snug", !n.isRead ? "text-foreground font-bold" : "text-foreground/70 font-medium")}>
                              {n.title}
                            </p>
                            <span className="text-[11px] text-muted-foreground font-medium italic">{n.time}</span>
                          </div>
                          {!n.isRead && <div className="w-2 h-2 rounded-full bg-primary self-center shrink-0" />}
                        </button>
                      ))}
                    </div>
                    <Link href="/thong-bao" className="block p-3 text-center text-[12px] font-black text-muted-foreground hover:text-primary bg-muted/30 border-t border-border/50 transition-colors uppercase tracking-widest">
                      Xem tất cả thông báo
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="hidden sm:flex items-center gap-7 text-[13px] font-bold text-foreground/80">
              {/* Saved Items Quick View */}
              <div className="relative" ref={savedRef}>
                <button 
                  onClick={() => setIsSavedOpen(!isSavedOpen)}
                  onMouseEnter={() => setIsSavedOpen(true)}
                  className="flex items-center gap-2 hover:text-primary transition-colors group py-2"
                >
                  <motion.div
                    animate={isSavedOpen ? { scale: 1.2, color: "var(--primary)" } : { scale: 1 }}
                  >
                    <Heart className={cn("w-5 h-5", isSavedOpen && "fill-primary")} />
                  </motion.div>
                  <span>Tin đã lưu</span>
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-0.5 px-2 py-0.5 bg-muted text-muted-foreground text-[10px] rounded-md group-hover:bg-primary/10 group-hover:text-primary transition-colors font-black"
                  >
                    3
                  </motion.span>
                </button>

                <AnimatePresence>
                  {isSavedOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      onMouseLeave={() => setIsSavedOpen(false)}
                      className="absolute top-full right-0 mt-3 w-80 bg-card rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-border overflow-hidden z-[100]"
                    >
                      <div className="p-3.5 border-b border-border/50 flex items-center justify-between bg-muted/30">
                        <h4 className="text-[12px] font-black text-foreground uppercase tracking-tight">Tin đã lưu gần đây</h4>
                      </div>
                      <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                        {savedItems.map((item) => (
                          <Link 
                            key={item.id}
                            href={`/listing/${item.slug}`}
                            className="flex items-center gap-3 p-3.5 hover:bg-muted/50 transition-colors border-b border-border/50 last:border-0 group/item"
                          >
                            <div className="w-16 h-16 rounded-xl overflow-hidden relative shrink-0 border border-border/50 shadow-sm">
                              <Image 
                                src={item.image} 
                                alt={item.title} 
                                fill 
                                className="object-cover group-hover/item:scale-110 transition-transform duration-500"
                              />
                            </div>
                            <div className="flex flex-col gap-1 min-w-0">
                              <p className="text-[13px] font-bold text-foreground line-clamp-1 group-hover/item:text-primary transition-colors">
                                {item.title}
                              </p>
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] font-black text-emerald-500 uppercase whitespace-nowrap">{item.price}</span>
                                <span className="text-[11px] text-muted-foreground font-bold italic translate-y-[0.5px]">{item.area}</span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <Link href="/tin-da-luu" className="block p-3.5 text-center text-[11px] font-black text-primary hover:bg-primary/5 transition-colors uppercase tracking-widest border-t border-border/50">
                        Xem tất cả tin đã lưu
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <Link href="/register" className="flex items-center gap-2 hover:text-primary transition-all hover:scale-105">
                <UserPlus className="w-4.5 h-4.5" />
                Đăng ký
              </Link>
              <Link href="/login" className="flex items-center gap-2 hover:text-primary transition-all hover:scale-105">
                <LogIn className="w-4.5 h-4.5" />
                Đăng nhập
              </Link>
            </div>

            {/* Post button */}
            <div className="flex items-center gap-3">
              <Link 
                href="/dashboard" 
                className="hidden xl:flex items-center gap-2 px-4 py-2 text-[13px] font-black uppercase tracking-tight text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-all"
              >
                <LayoutDashboard className="w-4.5 h-4.5" />
                Quản lý
              </Link>

              <Link 
                href="/dang-tin-moi" 
                className="flex items-center gap-1.5 px-4 py-2 text-[14px] font-bold text-white bg-[#f60] hover:bg-[#e50] rounded-lg shadow-sm transition-all active:scale-95"
              >
                <PlusCircle className="w-4 h-4 fill-white" />
                Đăng tin
              </Link>
            </div>

            <button className="lg:hidden p-2 text-slate-600">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Menu Navigation */}
      <div className="bg-card border-b border-border overflow-x-auto no-scrollbar sticky top-0 z-50 shadow-sm transition-all duration-500">
        <div className="container">
          <nav className="flex items-center min-w-max gap-1">
            {menuItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "px-5 py-4 text-[13px] font-black uppercase tracking-tight transition-all border-b-2 whitespace-nowrap",
                  (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                    ? "text-primary border-primary bg-primary/5 lg:bg-transparent" 
                    : "text-foreground/70 border-transparent hover:text-primary hover:bg-primary/5 lg:hover:bg-transparent"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
