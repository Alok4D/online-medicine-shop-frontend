"use client";
import React from "react";
import { useGetHomeBrandsQuery } from "@/redux/api/homeContent/homeContentApi";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const OurBrands = () => {
  const { data: brandsRes, isLoading } = useGetHomeBrandsQuery();
  const brands = brandsRes?.data ?? [];

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true }),
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-8 py-10 opacity-50 animate-pulse">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-32 w-32 bg-gray-200 rounded-full"></div>
        ))}
      </div>
    );
  }

  if (brands.length === 0) return null;

  return (
    <div className="py-20 px-2 md:px-4 lg:px-0 max-w-[1357px] mx-auto text-center">
      <h2 className="text-4xl font-medium mb-16 text-[#333]">Our Brands</h2>

      <div className="relative group max-w-6xl mx-auto">
        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {brands.map((brand) => (
              <CarouselItem
                key={brand.id}
                className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
              >
                <div className="flex flex-col items-center">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-fullflex items-center justify-center p-4 md:p-6 bg-white transition-all duration-300">
                    <img
                      src={brand.logo}
                      alt="Brand Logo"
                      className="max-w-32.75 max-h-32.5 object-contain transition-all duration-500"
                    />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation Arrows - Using the UI components but styled to match image */}
          <div className="sm:block">
            <CarouselPrevious className="absolute -left-6 lg:-left-12 top-1/2 -translate-y-1/2 w-10 min-w-10 h-10 rounded-full bg-gray-300 hover:bg-gray-400 border-none transition-colors hidden sm:flex items-center justify-center text-white" />
            <CarouselNext className="absolute -right-6 lg:-right-12 top-1/2 -translate-y-1/2 w-10 min-w-10 h-10 rounded-full bg-gray-300 hover:bg-gray-400 border-none transition-colors hidden sm:flex items-center justify-center text-white" />
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default OurBrands;
