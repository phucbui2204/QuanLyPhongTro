"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  Map as MapIcon, 
  List, 
  ChevronLeft, 
  Star, 
  MapPin,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import PropertyCard from "@/components/PropertyCard";
import { LISTINGS } from "@/lib/mock-data";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function MapSearchPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedListing, setSelectedListing] = useState<any>(null);
  const [viewMode, setViewMode] = useState<"map" | "list">("map");

  // Note: Leaflet requires window which is only available on client
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Dynamically load Leaflet
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);

      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.onload = () => {
        const L = (window as any).L;
        const map = L.map("map-container").setView([10.762622, 106.660172], 13);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Add dummy markers
        LISTINGS.forEach((listing, i) => {
           const lat = 10.762622 + (Math.random() - 0.5) * 0.05;
           const lng = 106.660172 + (Math.random() - 0.5) * 0.05;
           const marker = L.marker([lat, lng]).addTo(map);
           marker.on('click', () => setSelectedListing(listing));
        });
      };
      document.head.appendChild(script);
    }
  }, []);
  
  return (
    <div className="flex flex-col h-[calc(100vh-120px)] overflow-hidden bg-white">
      {/* Search & Filter Header */}
      <div className="border-b border-slate-100 p-4 bg-white z-20 shadow-sm">
        <div className="container-fluid flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
             <Link href="/" className="p-2 hover:bg-slate-50 rounded-xl text-slate-400">
                <ChevronLeft className="w-6 h-6" />
             </Link>
             <div className="relative flex-1 md:w-[400px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Khu vực, tên đường, dự án..." 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-[14px] font-bold outline-none focus:bg-white focus:border-blue-500 transition-all shadow-inner"
                />
             </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
             <button 
               onClick={() => setShowFilters(!showFilters)}
               className={cn(
                 "flex items-center gap-2 px-6 py-3 rounded-2xl text-[13px] font-black uppercase tracking-widest transition-all",
                 showFilters ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
               )}
             >
                <Filter className="w-4 h-4" />
                Bộ lọc
             </button>
             
             <div className="h-10 w-[1px] bg-slate-100 mx-2 hidden md:block" />
             
             <div className="flex bg-slate-100 p-1 rounded-2xl">
                <button 
                  onClick={() => setViewMode("map")}
                  className={cn(
                    "flex items-center gap-2 px-6 py-2 rounded-xl text-[12px] font-black uppercase tracking-tight transition-all",
                    viewMode === "map" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
                  )}
                >
                   <MapIcon className="w-4 h-4" />
                   Bản đồ
                </button>
                <button 
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "flex items-center gap-2 px-6 py-2 rounded-xl text-[12px] font-black uppercase tracking-tight transition-all",
                    viewMode === "list" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
                  )}
                >
                   <List className="w-4 h-4" />
                   Danh sách
                </button>
             </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 relative overflow-hidden">
        {/* Sidebar Listings */}
        <div className={cn(
          "absolute inset-y-0 left-0 z-10 bg-white w-full md:w-[450px] border-r border-slate-100 transition-transform duration-500 transform shadow-2xl md:shadow-none",
          viewMode === "map" && "translate-x-[-100%] md:translate-x-0"
        )}>
           <div className="h-full flex flex-col">
              <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                 <h2 className="text-lg font-black text-slate-800 uppercase tracking-tighter">Kết quả: {LISTINGS.length} tin đăng</h2>
                 <span className="text-[12px] font-bold text-slate-400">Sắp xếp: Mới nhất</span>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                 {LISTINGS.map((listing, idx) => (
                   <div key={idx} onClick={() => setSelectedListing(listing)} className="cursor-pointer">
                      <PropertyCard {...listing} />
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Map Area */}
        <div className="flex-1 bg-slate-50 relative">
           <div id="map-container" className="w-full h-full z-0" />

           {/* Floating Info Card when Marker selected */}
           {selectedListing && (
             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] md:w-[400px] bg-white rounded-[32px] p-2 shadow-2xl border border-slate-100 animate-in slide-in-from-bottom-4 duration-500 z-30">
                <div className="relative group">
                   <button 
                     onClick={() => setSelectedListing(null)}
                     className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur-md hover:bg-black transition-colors"
                   >
                      <X className="w-5 h-5" />
                   </button>
                   <PropertyCard {...selectedListing} />
                </div>
             </div>
           )}

           {/* Quick Search Overlay */}
           <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
              {["Hồ Chí Minh", "Hà Nội", "Đà Nẵng"].map(city => (
                <button key={city} className="bg-white/80 backdrop-blur-md border border-white px-5 py-3 rounded-2xl text-[12px] font-black uppercase tracking-widest text-slate-800 shadow-xl hover:bg-white transition-all active:scale-95">{city}</button>
              ))}
           </div>
        </div>
      </div>
      
      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
         <button 
           onClick={() => setViewMode(viewMode === "map" ? "list" : "map")}
           className="bg-slate-900 text-white px-8 py-4 rounded-full flex items-center gap-3 font-black text-[12px] uppercase tracking-widest shadow-2xl shadow-slate-400 active:scale-95"
         >
            {viewMode === "map" ? <List className="w-4 h-4" /> : <MapIcon className="w-4 h-4" />}
            {viewMode === "map" ? "Xem danh sách" : "Xem bản đồ"}
         </button>
      </div>
    </div>
  );
}
