"use client";

import { MapPin, Heart, Phone, Star, PlayCircle, Camera, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  isVip?: boolean;
  title: string;
  price: string;
  area: string;
  location: string;
  description: string;
  author: string;
  phone?: string;
  imageCount?: number;
  hasVideo?: boolean;
  rating?: number;
  slug?: string;
  image?: string;
}

export default function PropertyCard({
  isVip = false,
  title,
  price,
  area,
  location,
  description,
  author,
  phone,
  imageCount = 12,
  hasVideo = false,
  rating = 5,
  slug = "test-listing",
  image = "/images/listing/room-1.png"
}: PropertyCardProps) {
  const detailHref = `/listing/${slug}`;

  return (
    <div className="bg-card p-4 rounded-2xl border border-border hover:shadow-2xl hover:border-primary/20 transition-all group mb-6 relative overflow-hidden flex flex-col lg:flex-row gap-6">
      {isVip && <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-rose-500 to-rose-600 shadow-[2px_0_10px_rgba(244,63,94,0.3)]" />}
      
      {/* Image Section */}
      <div className="w-full lg:w-[280px] shrink-0 relative">
        <Link href={detailHref} className="block relative aspect-[4/3] lg:h-[220px] rounded-xl overflow-hidden group/img-link shadow-inner bg-muted">
           <Image 
             src={image} 
             alt={title}
             fill
             className="object-cover group-hover/img-link:scale-110 transition-transform duration-700 ease-out"
           />
           {hasVideo && (
             <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover/img-link:bg-black/30 transition-colors">
               <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                  <PlayCircle className="w-8 h-8 text-white fill-white/20" />
               </div>
             </div>
           )}
           <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-bold border border-white/10 z-10">
             <Camera className="w-3.5 h-3.5" /> {imageCount}
           </div>
           
           {isVip && (
              <div className="absolute top-3 left-3 bg-gradient-to-r from-rose-500 to-rose-600 text-white text-[10px] font-black px-3 py-1 rounded-lg shadow-xl shadow-rose-200 uppercase tracking-widest italic z-10">
                VIP
              </div>
           )}
           
           {/* Click Overlay for better UX */}
           <div className="absolute inset-0 bg-blue-600/0 group-hover/img-link:bg-blue-600/5 transition-colors pointer-events-none" />
        </Link>
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col py-1">
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  className={cn(
                    "w-3.5 h-3.5",
                    s <= rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"
                  )} 
                />
              ))}
            </div>
           <button className="text-muted-foreground hover:text-rose-500 transition-colors">
              <Heart className="w-5 h-5 transition-transform active:scale-125" />
           </button>
        </div>

        <Link href={detailHref} className="block group/title mb-3">
          <h3 className={cn(
            "text-[16px] sm:text-[18px] font-black leading-tight uppercase group-hover:text-primary transition-colors line-clamp-2 drop-shadow-sm",
            isVip ? "text-secondary" : "text-primary"
          )}>
            {title}
          </h3>
        </Link>

        {/* Price & Badge Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <span className="text-[18px] sm:text-[20px] font-black text-emerald-500 font-outfit uppercase tracking-tight">
             {price}
          </span>
          <div className="h-4 w-[1px] bg-border hidden sm:block" />
          <span className="text-[14px] font-black text-foreground/80 bg-muted px-3 py-1 rounded-full border border-border/50 italic">
             {area}
          </span>
          <div className="flex items-center gap-1.5 text-[14px] text-muted-foreground font-bold hover:text-primary transition-colors cursor-pointer ml-auto">
            <MapPin className="w-4 h-4 text-muted-foreground/60" />
            <span className="truncate max-w-[150px] sm:max-w-none">{location.split(',')[0]}</span>
          </div>
        </div>

        <p className="text-[13px] text-slate-500 line-clamp-2 mb-6 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
          {description}
        </p>

        {/* Footer Actions */}
        <div className="flex items-center justify-between mt-auto pt-5 border-t border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center text-[14px] font-black text-muted-foreground shadow-inner">
              {author.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-black text-foreground/80 uppercase tracking-tighter">{author}</span>
              <span className="text-[10px] text-muted-foreground font-bold italic">Vừa cập nhật</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link 
              href={detailHref}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-black text-white rounded-xl text-[12px] font-black transition-all hover:shadow-xl hover:shadow-slate-200 uppercase tracking-widest active:scale-95 shadow-sm"
            >
              Chi tiết <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-[#16c784] hover:bg-[#13ae73] text-white rounded-xl text-[12px] font-black transition-all hover:shadow-xl hover:shadow-emerald-100 uppercase tracking-widest active:scale-95 shadow-sm">
              <Phone className="w-4 h-4 fill-white" />
              {phone || "0988 123 456"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
