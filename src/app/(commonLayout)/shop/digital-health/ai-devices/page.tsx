"use client";

import React from "react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductCard } from "@/components/product/ProductCard";

const products = [
    {
        id: "oura-ring-4",
        name: "Oura Ring 4 - Silver",
        brand: "Oura",
        image: "/products/oura-ring-4.png",
        price: 0.00,
        rating: 4.8,
        reviewCount: 1240,
        isInStock: true,
        isBestselling: true,
    },
    {
        id: "whoop-superknit",
        name: "WHOOP 4.0 - SuperKnit Green",
        brand: "WHOOP",
        image: "/products/whoop-superknit.png",
        price: 0.00,
        rating: 4.7,
        reviewCount: 890,
        isInStock: true,
        isBestselling: true,
    },
    {
        id: "ringconn-gen2",
        name: "RingConn Gen 2 Air",
        brand: "RingConn",
        image: "/products/ringconn-gen2.png",
        price: 0.00,
        rating: 4.6,
        reviewCount: 560,
        isInStock: true,
        isBestselling: false,
    }
];

export default function AIDevicesPage() {
    return (
        <div className="min-h-screen bg-white pb-20">
            <div className="pt-6 max-w-[1357px] mx-auto px-4 sm:px-6 lg:px-8">
                <Breadcrumb
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Digital Health", href: "#" },
                        { label: "AI-powered Devices", href: "/shop/digital-health/ai-devices" },
                    ]}
                />

                <div className="mt-8 mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2 font-outfit">AI-powered Devices</h1>
                    <div className="h-1 w-20 bg-[#1A75FF] rounded-full mb-4"></div>
                    <p className="text-gray-600 max-w-2xl">
                        Discover the future of personal health monitoring. Our curated selection of AI-driven wearables allows you to track, analyze, and optimize your wellness with unprecedented precision.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="group transition-all duration-300 hover:translate-y-[-4px]">
                            <ProductCard
                                id={product.id}
                                name={product.name}
                                brand={product.brand}
                                image={product.image}
                                price={product.price}
                                rating={product.rating}
                                reviewCount={product.reviewCount}
                                isInStock={product.isInStock}
                                isBestselling={product.isBestselling}
                            />
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-blue-50 rounded-2xl p-8 border border-blue-100">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Coming Soon</h2>
                            <p className="text-gray-600">
                                This category is currently under development. Pricing and availability will be updated soon.
                            </p>
                        </div>
                        <div className="bg-[#1A75FF] text-white px-6 py-3 rounded-full font-medium">
                            Stay Updated
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
