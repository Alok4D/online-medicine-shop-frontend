"use client";

import Image from "next/image";
import Link from "next/link";
import { useGetAllBannersQuery } from "@/redux/api/content/contentApi";
import { useGetCategoriesQuery } from "@/redux/api/category/categoryApi";

export default function HeroMedicalSupplies() {

    const { data: bannerData, isLoading: isBannerLoading } = useGetAllBannersQuery();

    // Find the first active banner
    const activeBanner = bannerData?.data?.find((banner) => banner.isActive);
    const bannerImage = activeBanner?.image || "/cover.png";

    // ai device navigaton
    const { data: categoriesResponse } = useGetCategoriesQuery();
    const categories =
        categoriesResponse?.data?.filter((cat) => cat.isActive) || [];
    // console.log("Categories in HeroMedicalSupplies:", categories);
    return (
        <section className="relative min-h-125 lg:min-h-175 flex items-center overflow-hidden">
            {/* Background Image Container */}
            <div className="absolute inset-0 z-0">
                {isBannerLoading ? (
                    <div className="w-full h-full bg-gray-200 animate-pulse" />
                ) : (
                    <Image
                        src={bannerImage}
                        alt={activeBanner?.tag || "Medical Supplies Background"}
                        fill
                        priority
                        className="object-cover object-center lg:object-[center_20%]"
                    />
                )}
                {/* Gradient Overlay for Text Contrast */}
                <div className="absolute inset-0 bg-linear-to-r from-white/90 via-white/30 to-transparent z-1" />
            </div>

            <div className="relative z-10 max-w-[1357px] mx-auto px-4 sm:px-6 lg:px-0 w-full py-20 lg:py-32">
                <div className="max-w-2xl space-y-8">
                    {/* Text content */}
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-6xl lg:text-[61px] font-extrabold text-[#1A1A1A] leading-[1.2] tracking-tight">
                            Premium Medical Supplies for Everyone
                        </h1>

                        <p className="text-lg md:text-xl text-[#4A4A4A] leading-relaxed max-w-lg">
                            Quality equipment, competitive prices, and fast delivery.
                            Everything you need in one place.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-5 pt-4">
                        <Link
                            href="/shop/ppe"
                            className="inline-flex items-center justify-center px-10 py-4 bg-[#0070F3] text-white font-bold text-lg rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-xl shadow-blue-500/25"
                        >
                            Shop Now <span className="ml-2 font-light">→</span>
                        </Link>

                        <Link
                            href="/quotation-details"
                            className="inline-flex items-center justify-center px-10 py-4 border-2 border-[#0070F3] text-[#0070F3] font-bold text-lg rounded-xl hover:bg-blue-50 transition-all duration-300 bg-blue-50/30 backdrop-blur-sm"
                        >
                            Get B2B Quotation
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
