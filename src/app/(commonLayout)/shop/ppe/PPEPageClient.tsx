/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductCard } from "@/components/product/ProductCard";
import { Pagination } from "@/components/ui/pagination";
import { FilterSidebar } from "@/components/product/FilterSidebar";
import { calculateAverageRating, parseProductImages, cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";
import { WhyShopWithUsSection } from "@/components/shop/WhyShopWithUsSection";
import { FaqSection } from "@/components/shop/FaqSection";
import { NewsletterBar } from "@/components/shop/NewsletterBar";
import {
  useGetProductsQuery,
  useGetFeaturedProductsQuery,
} from "@/redux/api/product/productApi";
import { useGetCategoriesQuery } from "@/redux/api/category/categoryApi";
import { useGetAllProductBannersQuery } from "@/redux/api/contentProduct/contentProductApi";

export default function PPEPageClient() {
  const searchParams = useSearchParams();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoSlideRef = useRef<NodeJS.Timeout | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("latest");
  const productsPerPage = 12;

  // Get query params from URL
  const searchTerm = searchParams.get("searchTerm") || undefined;
  const categoryId = searchParams.get("categoryId") || undefined;
  const brandId = searchParams.get("brandId") || undefined;
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const inStock = searchParams.get("inStock");

  // Fetch featured products for carousel
  const { data: featuredProductsResponse } = useGetFeaturedProductsQuery();
  const featuredProducts = (featuredProductsResponse?.data?.data || []).filter(
    (product: any) => product.stock > 0,
  );

  // Fetch categories for breadcrumb and filter support
  const { data: categoriesResponse } = useGetCategoriesQuery();
  const categories =
    categoriesResponse?.data?.filter((cat) => cat.isActive) || [];

  // Build query params for API
  const queryParams: {
    page: number;
    limit: number;
    searchTerm?: string;
    categoryId?: string;
    brandId?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  } = {
    page: currentPage,
    limit: productsPerPage,
  };

  if (searchTerm) {
    queryParams.searchTerm = searchTerm;
  }
  if (categoryId) {
    queryParams.categoryId = categoryId;
  }
  if (brandId) {
    queryParams.brandId = brandId;
  }
  if (minPrice) {
    queryParams.minPrice = Number(minPrice);
  }
  if (maxPrice) {
    queryParams.maxPrice = Number(maxPrice);
  }
  if (inStock === "true") {
    queryParams.inStock = true;
  }

  // Map sortBy to API params
  if (sortBy === "price-low") {
    queryParams.sortBy = "price";
    queryParams.sortOrder = "asc";
  } else if (sortBy === "price-high") {
    queryParams.sortBy = "price";
    queryParams.sortOrder = "desc";
  } else if (sortBy === "latest") {
    queryParams.sortBy = "createdAt";
    queryParams.sortOrder = "desc";
  }

  // Fetch products
  const {
    data: productsResponse,
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetProductsQuery(queryParams);

  const productsRef = useRef<HTMLDivElement>(null);
  const products = (productsResponse?.data || []).filter(
    (product: any) => product.stock > 0,
  );
  const meta = productsResponse?.meta;
  const totalPages = meta?.totalPage || 1;

  // Fetch product banners
  const { data: productBannersResponse } = useGetAllProductBannersQuery();
  const activeProductBanner = productBannersResponse?.data?.find(
    (b) => b.isActive,
  );
  const bannerImage = activeProductBanner?.image || "/promotional-banner.jpg";
  const bannerAlt =
    activeProductBanner?.tag ||
    "BUY WOUND CARE SUPPLIES - $10 OFF $100 - Code: WC10C";

  // Convert API product to ProductCard format
  const convertProductToCard = (
    product: (typeof products)[0],
  ): {
    id: string;
    image: string;
    brand: string;
    name: string;
    rating: number;
    reviewCount: number;
    price: number;
    oldPrice?: string;
    isBestselling: boolean;
    stock?: number;
    isInStock?: boolean;
  } => {
    if (!product) {
      return {
        id: "",
        image: "",
        brand: "",
        name: "",
        rating: 0,
        reviewCount: 0,
        price: 0,
        oldPrice: undefined,
        isBestselling: false,
        stock: 0,
        isInStock: false,
      };
    }

    const productPrice = Number(product.price) || 0;
    const productDiscountPrice =
      product.discountPrice !== null && product.discountPrice !== undefined
        ? Number(product.discountPrice)
        : null;

    const hasDiscount =
      productDiscountPrice !== null && productDiscountPrice > 0;
    const currentPriceValue = hasDiscount ? productDiscountPrice : productPrice;
    const oldPriceValue = hasDiscount ? productPrice : undefined;

    return {
      id: product.id || "",
      image: parseProductImages(product.images, product.multipleImages)[0] || "",
      brand: product.brand?.name || "",
      name: product.name || "",
      rating: calculateAverageRating(product.reviews),
      reviewCount: product._count?.reviews || 0,
      price: currentPriceValue,
      oldPrice: oldPriceValue ? `$${oldPriceValue.toFixed(2)}` : undefined,
      isBestselling: (product.soldCount || 0) > 100,
      stock: product.stock,
      isInStock: product.isInStock,
    };
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, categoryId, brandId, minPrice, maxPrice, inStock]);

  // Responsive items per slide
  const getItemsPerSlide = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1024) return 5;
      if (window.innerWidth >= 768) return 4;
      if (window.innerWidth >= 640) return 3;
      return 2;
    }
    return 5;
  };

  const [itemsPerSlide, setItemsPerSlide] = useState(5);
  const totalSlides =
    Math.ceil(featuredProducts.length / (itemsPerSlide || 5)) || 1;

  // Update items per slide on resize
  useEffect(() => {
    const updateItemsPerSlide = () => {
      setItemsPerSlide(getItemsPerSlide());
    };

    updateItemsPerSlide();
    window.addEventListener("resize", updateItemsPerSlide);
    return () => window.removeEventListener("resize", updateItemsPerSlide);
  }, []);

  // Auto slide functionality
  useEffect(() => {
    if (isAutoPlaying && totalSlides > 1) {
      autoSlideRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }, 5000);
    }

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
    };
  }, [isAutoPlaying, totalSlides]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    if (autoSlideRef.current) {
      clearInterval(autoSlideRef.current);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="pt-6">
        {/* Breadcrumb Navigation */}
        <div className="mb-6 max-w-[1357px] mx-auto">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop/ppe" },
              {
                label: searchTerm
                  ? `Search: "${searchTerm}"`
                  : categoryId
                    ? categoryId.includes(",")
                      ? "Multiple Categories"
                      : categories?.find((c) => c.id === categoryId)?.name || "Products"
                    : "All Products",
              },
              ...(meta ? [{ label: `${meta.total} products found` }] : []),
            ]}
          />
        </div>

        {/* Promotional Banner - Full Image */}
        <div className="mb-6 sm:mb-8 overflow-hidden max-w-[1357px] mx-auto">
          <div className="relative w-full" style={{ aspectRatio: "1200/52.7" }}>
            <Image
              src={bannerImage}
              alt={bannerAlt}
              fill
              className="object-cover object-center  w-full h-full"
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1440px"
            />
          </div>
        </div>

        {/* Product Category Carousel */}
        <div className="mb-8 max-w-[1357px] mx-auto">
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentSlide * 100}%)`,
                }}
              >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                  <div
                    key={slideIndex}
                    className="min-w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
                  >
                    {featuredProducts
                      .slice(
                        slideIndex * itemsPerSlide,
                        slideIndex * itemsPerSlide + itemsPerSlide,
                      )
                      .map((product, index) => (
                        <a
                          key={`${slideIndex}-${index}`}
                          href={`/shop/ppe/${product.id}`}
                          className="flex flex-col items-center cursor-pointer group"
                        >
                          <div className="w-full aspect-square bg-white rounded-lg flex items-center justify-center mb-2 sm:mb-3 border border-gray-200 shadow-sm group-hover:shadow-md transition-all duration-300 overflow-hidden">
                            {parseProductImages(product.images, product.multipleImages)[0] ? (
                              <Image
                                src={parseProductImages(product.images, product.multipleImages)[0]}
                                alt={product.name}
                                width={300}
                                height={300}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                <span className="text-gray-400 text-xs font-medium">
                                  No Image
                                </span>
                              </div>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm md:text-base text-gray-900 text-center font-medium leading-tight px-1 line-clamp-2">
                            {product.name}
                          </p>
                        </a>
                      ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Carousel Indicators */}
          {totalSlides > 1 && (
            <div className="flex justify-center gap-2 mt-4 sm:mt-6 max-w-[1357px] mx-auto">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide
                    ? "w-8 bg-gray-900"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Products Section with Filters */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 max-w-[1357px] mx-auto">
          {/* Filter Sidebar */}
          <div className="lg:w-64 shrink-0">
            <FilterSidebar />
          </div>

          {/* Products Grid */}
          <div ref={productsRef} className="flex-1 mb-8 scroll-mt-20">
            {/* Sorting Dropdown */}
            <div className="mb-4 sm:mb-6 flex justify-start">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] border-gray-300 bg-white">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="latest">Latest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="bestsellers">Bestsellers</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {isLoading ? (
              <div className="w-full flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : isError ? (
              <div className="w-full flex items-center justify-center py-12">
                <div className="text-red-600">
                  Error loading products:{" "}
                  {error && "message" in error
                    ? String(error.message)
                    : "Unknown error"}
                </div>
              </div>
            ) : products.length === 0 ? (
              <div className="w-full flex items-center justify-center py-12">
                <div className="text-gray-600 text-center">
                  <p className="text-lg font-medium mb-2">No products found</p>
                  <p className="text-sm">
                    {searchTerm
                      ? `Try searching with different keywords`
                      : "There are no products available at the moment"}
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="relative">
                  <div
                    className={cn(
                      "grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 transition-opacity duration-300",
                      isFetching
                        ? "opacity-40 pointer-events-none"
                        : "opacity-100",
                    )}
                  >
                    {products.map((product) => (
                      <ProductCard
                        key={product.id}
                        {...convertProductToCard(product)}
                      />
                    ))}
                  </div>

                  {isFetching && (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="bg-white/50 backdrop-blur-sm p-4 rounded-full shadow-lg">
                        <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                      isFetching={isFetching}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Why Shop With Us + FAQ + Newsletter (Reusable sections) */}
        <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
          <WhyShopWithUsSection />
        </div>

        <div className="mt-10 sm:mt-14 max-w-[1357px] w-[95%] mx-auto">
          <FaqSection />
        </div>

        <div className="mt-10 sm:mt-14">
          <NewsletterBar />
        </div>
      </div>
    </div>
  );
}
