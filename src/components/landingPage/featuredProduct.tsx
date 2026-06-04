"use client";

import React from "react";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { ChevronRight } from "lucide-react";
import { useGetFeaturedProductsQuery } from "@/redux/api/product/productApi";
import { calculateAverageRating, parseProductImages } from "@/lib/utils";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

// Product Card Props Interface
interface ProductCardData {
    id: string;
    image: string;
    brand: string;
    name: string;
    rating: number;
    reviewCount: number;
    price?: number;
    currentPrice?: string;
    oldPrice?: string;
    isBestselling?: boolean;
}

// Dummy featured products data
const DUMMY_PRODUCTS: ProductCardData[] = [
    {
        id: "1",
        image:
            "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&h=800&fit=crop&q=80",
        brand: "3M Health Care",
        name: "N95 Respirator Mask (Box of 20)",
        rating: 4.8,
        reviewCount: 234,
        price: 45.99,
        currentPrice: "$45.99",
        oldPrice: "$59.99",
        isBestselling: true,
    },
    {
        id: "2",
        image:
            "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=800&h=800&fit=crop&q=80",
        brand: "3M Health Care",
        name: "Digital Blood Pressure Monitor",
        rating: 4.6,
        reviewCount: 189,
        price: 79.75,
        currentPrice: "$79.75",
        isBestselling: false,
    },
    {
        id: "3",
        image:
            "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=800&fit=crop&q=80",
        brand: "Omron",
        name: "Nebulizer Machine Compressor",
        rating: 4.7,
        reviewCount: 156,
        price: 69.75,
        currentPrice: "$69.75",
        isBestselling: false,
    },
    {
        id: "4",
        image:
            "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=800&fit=crop&q=80",
        brand: "Philips Healthcare",
        name: "AI-Powered ECG Monitor",
        rating: 4.9,
        reviewCount: 312,
        price: 229.75,
        currentPrice: "$229.75",
        isBestselling: true,
    },
];

const FeaturedProduct = () => {
    const {
        data: productsResponse,
        isLoading,
        error,
    } = useGetFeaturedProductsQuery();

    const plugin = React.useRef(
        Autoplay({ delay: 3000, stopOnInteraction: true }),
    );

    const products: ProductCardData[] = productsResponse?.data?.data
        ? productsResponse.data.data.map((product) => ({
            id: product.id,
            image: parseProductImages(product.images, product.multipleImages)[0],
            brand: product.brand?.name || "Unknown Brand",
            name: product.name,
            rating: calculateAverageRating(product.reviews),
            reviewCount: product._count?.reviews || 0,
            price: product.price,
            currentPrice: `$${product.price.toFixed(2)}`,
            oldPrice: product.discountPrice
                ? `$${product.discountPrice.toFixed(2)}`
                : undefined,
            isBestselling: product.isBestSellingProduct,
        }))
        : DUMMY_PRODUCTS.slice(0, 4);

    return (
        <section className="py-12 bg-white">
            <div className="max-w-339.25 mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        Featured Products
                    </h2>
                    <Link
                        href="/shop/ppe"
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold transition-colors group"
                    >
                        <span>View All</span>
                        <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Loading */}
                {isLoading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="flex items-center justify-center py-20">
                        <p className="text-gray-600">Failed to load featured products</p>
                    </div>
                )}

                {/* Carousel */}
                {!isLoading && !error && products.length > 0 && (
                    <div className="relative group">
                        <Carousel
                            plugins={[plugin.current]}
                            className="w-full"
                            opts={{
                                align: "start",
                                loop: true,
                            }}
                        >
                            <CarouselContent className="-ml-4">
                                {products.map((product) => (
                                    <CarouselItem
                                        key={product.id}
                                        className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4 flex"
                                    >
                                        <ProductCard
                                            id={product.id}
                                            image={product.image}
                                            brand={product.brand}
                                            name={product.name}
                                            rating={product.rating}
                                            reviewCount={product.reviewCount}
                                            price={product.price || 0}
                                            oldPrice={product.oldPrice}
                                            isBestselling={product.isBestselling}
                                        />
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
                )}
            </div>
        </section>
    );
};

export default FeaturedProduct;
