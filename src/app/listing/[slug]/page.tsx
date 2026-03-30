"use client";

import { useParams, useRouter } from "next/navigation";
import { LISTINGS } from "@/lib/mock-data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ListingGallery from "@/components/ListingGallery";
import ListingHeaderInfo from "@/components/ListingHeaderInfo";
import ListingContactSidebar from "@/components/ListingContactSidebar";
import ListingDetailsGrid from "@/components/ListingDetailsGrid";
import ListingFeatures from "@/components/ListingFeatures";
import ListingMap from "@/components/ListingMap";
import ListingContactFooter from "@/components/ListingContactFooter";
import ReviewSystem from "@/components/ReviewSystem";
import RelatedListings from "@/components/RelatedListings";
import DistrictLinks from "@/components/DistrictLinks";
import PostAdSupport from "@/components/PostAdSupport";
import IntroStats from "@/components/IntroStats";
import ListingBreadcrumbs from "@/components/ListingBreadcrumbs";
import PriceDetailsCard from "@/components/PriceDetailsCard";
import PropertyRules from "@/components/PropertyRules";
import HostProfileCard from "@/components/HostProfileCard";
import StickyMobileContact from "@/components/StickyMobileContact";
import BookingModal from "@/components/BookingModal";
import LivingCostCalculator from "@/components/LivingCostCalculator";
import ProximityMatrix from "@/components/ProximityMatrix";
import EngagementPulse from "@/components/EngagementPulse";
import { useState } from "react";

export default function ListingDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  
  const listing = LISTINGS.find(l => l.slug === slug) || LISTINGS[0];
  
  const breadcrumbItems = [
    { label: "Cho thuê nhà", href: "/cho-thue-nha" },
    { label: listing.location.split(',')[0], href: "#" },
    { label: listing.title }
  ];

  const district = listing.location.split(',')[0];
  const relatedItems = LISTINGS
    .filter(l => l.id !== listing.id && l.location.includes(district))
    .slice(0, 4);
  
  // If not enough related in same district, fill with others
  if (relatedItems.length < 4) {
    const others = LISTINGS.filter(l => l.id !== listing.id && !relatedItems.find(r => r.id === l.id));
    relatedItems.push(...others.slice(0, 4 - relatedItems.length));
  }

  const newItems = [...LISTINGS].reverse().slice(0, 4);
  
  return (
    <main className="bg-[#f8f9fa] min-h-screen">
      <div className="container py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ListingBreadcrumbs items={breadcrumbItems} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">
            <EngagementPulse 
               views={listing.monthlyViews || 120}
               saves={listing.savingCount || 45}
             />

            <ListingHeaderInfo 
               title={listing.title}
               price={listing.price}
               area={listing.area}
               postedTime={listing.postedTime || "Vừa cập nhật"}
               location={listing.location}
            />
            
            <ListingGallery images={listing.images || []} />

            <div className="bg-white rounded-[32px] border border-slate-100 shadow-2xl shadow-slate-200/50 p-8 sm:p-12 space-y-16">
               <ListingDetailsGrid 
                 address={listing.address}
                 details={(listing.details || []) as any}
                 description={listing.description}
               />
               
               <ListingFeatures amenities={listing.amenities || []} />
                
                <PriceDetailsCard 
                  deposit={listing.deposit || "Thỏa thuận"}
                  electricityPrice={listing.electricityPrice || "3.500đ/kwh"}
                  waterPrice={listing.waterPrice || "100.000đ/người"}
                  serviceFee={listing.serviceFee || "Miễn phí"}
                />

                <PropertyRules rules={listing.rules || ["Giữ gìn vệ sinh chung", "Không làm ồn sau 23h", "An ninh tự quản"]} />

                <LivingCostCalculator 
                  basePrice={listing.price}
                  electricityPrice={listing.electricityPrice || "3.500đ/kwh"}
                  waterPrice={listing.waterPrice || "100.000đ/người"}
                  serviceFee={listing.serviceFee || "Miễn phí"}
                />

                <ListingMap address={listing.address} />

                <ProximityMatrix poiList={listing.poi || []} />
                
                <ListingContactFooter 
                  agentName={listing.agentName || listing.author}
                  phone={listing.phone || "0988 123 456"}
                />
            </div>

            <ReviewSystem />

            <RelatedListings 
              title="Tin đăng cùng khu vực" 
              listings={relatedItems.map(l => ({ 
                title: l.title, 
                price: l.price, 
                location: l.location, 
                time: l.postedTime || "Vừa cập nhật",
                slug: l.slug
              }))} 
            />
            <RelatedListings 
              title="Tin đăng mới cập nhật" 
              listings={newItems.map(l => ({ 
                title: l.title, 
                price: l.price, 
                location: l.location, 
                time: l.postedTime || "Vừa cập nhật",
                slug: l.slug
              }))} 
            />
            
            <DistrictLinks />
            
            <PostAdSupport />
          </div>

          {/* Sidebar Column */}
          <div className="hidden lg:block space-y-6">
            <ListingContactSidebar 
               agentName={listing.agentName || listing.author}
               phone={listing.phone || "0988 123 456"}
               onBookingOpen={() => setIsBookingOpen(true)}
            />
            <HostProfileCard 
              name={listing.agentName || listing.author}
              stats={listing.hostStats || {
                joinTime: "2 năm trước",
                responseRate: "98%",
                totalListings: 12,
                verified: true
              }}
            />
          </div>
        </div>

        <div className="mt-24 pt-24 border-t border-slate-200">
           <IntroStats />
        </div>
      </div>

      <StickyMobileContact 
        phone={listing.phone || "0988 123 456"} 
        onBookingOpen={() => setIsBookingOpen(true)} 
      />
      
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        agentName={listing.agentName || listing.author} 
      />
    </main>
  );
}
