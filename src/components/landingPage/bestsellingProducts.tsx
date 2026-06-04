"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { ChevronRight, Star } from "lucide-react";
import {
    useGetBestSellingProductsQuery,
} from "@/redux/api/product/productApi";
import { calculateAverageRating, parseProductImages } from "@/lib/utils";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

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

// Dummy bestselling products data
const DUMMY_BESTSELLING_PRODUCTS: ProductCardData[] = [
    {
        id: "1",
        image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&h=800&fit=crop&q=80",
        brand: "3M Health Care",
        name: "N95 Respirator Mask (Box of 20)",
        rating: 4.8,
        reviewCount: 234,
        currentPrice: "$45.99",
        isBestselling: true,
    },
    {
        id: "2",
        image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=800&h=800&fit=crop&q=80",
        brand: "3M Health Care",
        name: "Digital Blood Pressure Monitor",
        rating: 4.6,
        reviewCount: 189,
        currentPrice: "$79.75",
        isBestselling: true,
    },
    {
        id: "3",
        image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=800&fit=crop&q=80",
        brand: "Omron",
        name: "Nebulizer Machine Compressor",
        rating: 4.7,
        reviewCount: 156,
        currentPrice: "$69.75",
        isBestselling: true,
    },
    {
        id: "4",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=800&fit=crop&q=80",
        brand: "Philips Healthcare",
        name: "AI-Powered ECG Monitor",
        rating: 4.9,
        reviewCount: 312,
        currentPrice: "$229.75",
        isBestselling: true,
    },
];

const BestsellingProducts = () => {
    const { data: productsResponse, isLoading, error } =
        useGetBestSellingProductsQuery();

    const products =
        productsResponse?.data?.data
            ? productsResponse.data.data.map((product) => ({
                id: product.id,
                image: parseProductImages(product.images, product.multipleImages)[0],
                brand: product.brand?.name || "Unknown Brand",
                name: product.name,
                rating: calculateAverageRating(product.reviews),
                reviewCount: product._count?.reviews || 0,
                price: product.price,
                oldPrice: product.discountPrice
                    ? `$${product.discountPrice.toFixed(2)}`
                    : undefined,
                isBestselling: true,
            }))
            : DUMMY_BESTSELLING_PRODUCTS.map((product) => ({
                ...product,
                price:
                    product.price ||
                    parseFloat(
                        product.currentPrice?.replace("$", "") || "0"
                    ),
            }));

    return (
        <section className="py-12 bg-white">
            <div className="max-w-[1357px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                        <Star className="h-6 w-6 sm:h-7 sm:w-7 fill-orange-500 text-orange-500" />
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                            Bestselling Products
                        </h2>
                    </div>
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
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500" />
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="flex items-center justify-center py-20">
                        <p className="text-gray-600">
                            Failed to load bestselling products
                        </p>
                    </div>
                )}

                {/* Carousel */}
                {!isLoading && !error && products.length > 0 && (
                    <div className="relative">
                        <Carousel
                            opts={{ align: "start" }}
                            className="w-full"
                        >
                            <CarouselContent>
                                {products.map((product) => (
                                    <CarouselItem
                                        key={product.id}
                                        className="basis-full sm:basis-1/2 lg:basis-1/4"
                                    >
                                        <ProductCard
                                            id={product.id}
                                            image={product.image}
                                            brand={product.brand}
                                            name={product.name}
                                            rating={product.rating}
                                            reviewCount={product.reviewCount}
                                            price={product.price}
                                            oldPrice={product.oldPrice}
                                            isBestselling={
                                                product.isBestselling
                                            }
                                        />
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* Navigation Arrows */}
                            <div className="sm:block">
                                <CarouselPrevious className="absolute -left-6 lg:-left-12 top-1/2 -translate-y-1/2 w-10 min-w-10 h-10 rounded-full bg-gray-300 hover:bg-gray-400 border-none transition-colors hidden sm:flex items-center justify-center text-white" />
                                <CarouselNext className="absolute -right-6 lg:-right-12 top-1/2 -translate-y-1/2 w-10 min-w-10 h-10 rounded-full bg-gray-300 hover:bg-gray-400 border-none transition-colors hidden sm:flex items-center justify-center text-white" />
                            </div>
                        </Carousel>
                    </div>
                )}
            </div>


            <div className="flex justify-center items-center mt-20">
                <Link
                    href="/quotation-details"
                    className="inline-flex items-center justify-center px-10 py-4 border-2 border-[#0070F3] text-[#0070F3] font-bold text-lg rounded-xl hover:bg-blue-50 transition-all duration-300"
                >
                    Get B2B Quotation
                </Link>
            </div>
        </section>
    );
};

export default BestsellingProducts;
