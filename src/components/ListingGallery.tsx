"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Camera, X, Maximize2, Play, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ListingGalleryProps {
  images?: string[];
}

export default function ListingGallery({ images = [] }: ListingGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [mediaType, setMediaType] = useState<"image" | "video">("image");

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isLightboxOpen) {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
        if (e.key === "Escape") setIsLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, activeIndex]);

  // Prevent scroll when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isLightboxOpen]);

  const next = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="space-y-6">
      {/* Media Toggle */}
      <div className="flex items-center gap-3">
         <button 
           onClick={() => setMediaType("image")}
           className={cn(
             "px-6 py-2 rounded-xl text-[12px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
             mediaType === "image" ? "bg-slate-900 text-white shadow-lg shadow-slate-200" : "bg-white text-slate-400 border border-slate-100"
           )}
         >
            <ImageIcon className="w-4 h-4" /> Hình ảnh ({images.length})
         </button>
         <button 
           onClick={() => setMediaType("video")}
           className={cn(
             "px-6 py-2 rounded-xl text-[12px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
             mediaType === "video" ? "bg-rose-500 text-white shadow-lg shadow-rose-200" : "bg-white text-slate-400 border border-slate-100"
           )}
         >
            <Play className="w-4 h-4 fill-current" /> Video (1)
         </button>
      </div>

      {/* Main Display */}
      <div 
        className="relative aspect-[16/10] bg-slate-900 rounded-[32px] overflow-hidden group shadow-2xl shadow-slate-200 cursor-zoom-in"
        onClick={() => setIsLightboxOpen(true)}
      >
        <AnimatePresence mode="wait">
          {mediaType === "image" ? (
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center font-bold"
            >
              <div className="relative w-full h-full">
                 <Image 
                   src={images[activeIndex]} 
                   alt={`Room View ${activeIndex + 1}`}
                   fill
                   className="object-cover"
                   priority
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="video"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-800 flex items-center justify-center"
            >
               <div className="text-center text-white space-y-6">
                  <div className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-rose-500/50 animate-pulse">
                     <Play className="w-10 h-10 fill-white" />
                  </div>
                  <p className="text-[14px] font-black uppercase tracking-widest text-slate-300">Xem video thực tế phòng trọ</p>
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hover Hint */}
        {mediaType === "image" && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none z-10">
             <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/30 flex items-center gap-2 text-white font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <Maximize2 className="w-5 h-5" /> Click để xem ảnh lớn
             </div>
          </div>
        )}

        {/* Navigation Arrows */}
        {mediaType === "image" && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-xl flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 z-20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-xl flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 z-20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Counter */}
        {mediaType === "image" && (
          <div className="absolute bottom-6 left-6 bg-black/40 backdrop-blur-md text-white text-[13px] px-4 py-2 rounded-xl flex items-center gap-2 font-bold tracking-tight z-20">
            <Camera className="w-4 h-4" />
            {activeIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {mediaType === "image" && (
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {images.map((img, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative min-w-[100px] sm:min-w-[120px] aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all shrink-0",
                idx === activeIndex 
                  ? "border-rose-500 ring-4 ring-rose-500/10 scale-95" 
                  : "border-transparent opacity-70 hover:opacity-100 hover:scale-105"
              )}
            >
               <Image 
                 src={img} 
                 alt={`Thumb ${idx + 1}`}
                 fill
                 className="object-cover"
               />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-10"
          >
            {/* Close Button */}
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors border border-white/20 backdrop-blur-md z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Lightbox Image */}
            <div className="relative w-full h-full max-w-6xl max-h-[80vh] flex items-center justify-center group/lb">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                   <Image 
                     src={images[activeIndex]} 
                     alt={`Lightbox Room View ${activeIndex + 1}`}
                     fill
                     className="object-contain"
                   />
                </motion.div>
              </AnimatePresence>

              {/* Lightbox Navigation */}
              <button 
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 hover:bg-white/20 text-white rounded-2xl flex items-center justify-center transition-all opacity-60 hover:opacity-100 border border-white/10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 hover:bg-white/20 text-white rounded-2xl flex items-center justify-center transition-all opacity-60 hover:opacity-100 border border-white/10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

            {/* Lightbox Footer (Info) */}
            <div className="mt-8 text-center text-white/50 space-y-2">
               <p className="text-[14px] font-bold text-white uppercase tracking-[0.2em]">View {activeIndex + 1} of {images.length}</p>
               <p className="text-[12px] opacity-60">Sử dụng phím mũi tên hoặc click để xem ảnh tiếp theo</p>
            </div>
            
            {/* Lightbox Mini Thumbs */}
            <div className="flex gap-2 mt-8 overflow-x-auto max-w-full no-scrollbar pb-2">
               {images.map((img, idx) => (
                 <button 
                   key={idx}
                   onClick={() => setActiveIndex(idx)}
                   className={cn(
                     "relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0",
                     idx === activeIndex ? "border-[#f60] scale-90" : "border-transparent opacity-40 hover:opacity-100"
                   )}
                 >
                    <Image src={img} alt="mini" fill className="object-cover" />
                 </button>
               ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
