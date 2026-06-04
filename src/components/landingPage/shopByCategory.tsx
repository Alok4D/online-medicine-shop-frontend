
"use client";

import { useGetCategoriesQuery } from "@/redux/api/category/categoryApi";
import { CategoryData } from "@/types/global";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

const CATEGORY_DISPLAY_DATA: Record<string, { icon: string; displayName: string; description: string }> = {
    "Wound Care": {
        icon: "https://cdn-icons-png.flaticon.com/512/12106/12106352.png",
        displayName: "Wound Care",
        description: "Advanced dressings and healing solutions."
    },
    "Urologicals": {
        icon: "/urology-icon-on-white-background-free-vector.png",
        displayName: "Urologicals",
        description: "Catheters and urology supplies."
    },
    "Ostomy": {
        icon: "/ostomy-surgery-hospital-color-icon-illustration-vector.png",
        displayName: "Ostomy",
        description: "Pouching systems and skin care."
    },
    "Respiratory": {
        icon: "/lung-human-icon-respiratory-system-healthy-lungs-anatomy-flat-medical-organ-icon-free-vector.png",
        displayName: "Respiratory",
        description: "Oxygen therapy and nebulizers."
    },
    "Enteral Feeding": {
        icon: "/images (1).png",
        displayName: "Enteral Feeding",
        description: "Feeding tubes and nutrition sets."
    },
    "Incontinence": {
        icon: "https://lwha.com/wp-content/uploads/2021/11/Final-IconsUrinary-Incontinence2.png",
        displayName: "Incontinence",
        description: "Protective briefs and pads."
    },
    "Mastectomy": {
        icon: "/images (2).png",
        displayName: "Mastectomy",
        description: "Breast forms and post-surgical bras."
    },
    "Syringes": {
        icon: "/images.png",
        displayName: "Syringes",
        description: "Sterile needles and insulin syringes."
    },
    "Diagnostics": {
        icon: "/depositphotos_79128180-stock-illustration-diagnostic-icon-button.png",
        displayName: "Diagnostics",
        description: "Blood pressure and glucose monitors."
    },
    "Fitness": {
        icon: "/gym-fitness-logo-or-label-icon-sport-bodybuilding-concept-vector (1).png",
        displayName: "Fitness",
        description: "Exercise equipment and rehab tools."
    },
    "Wellness": {
        icon: "/health-wellness-logo-vector-art-design-business-branding-company-identity_1313560-1445.png",
        displayName: "Wellness",
        description: "Supplements and personal care."
    },
    "IV": {
        icon: "/iv-drip-flat-colored-icon-for-hospital-infusion-and-medical-treatment-concept-vector-removebg-preview.png",
        displayName: "IV Therapy",
        description: "Infusion pumps and IV start kits."
    },
    "PPE": {
        icon: "/covid-medical-protection-personal-protective-equipment-hospital-coronavirus-vector-illustration-177594018-removebg-preview.png",
        displayName: "PPE",
        description: "Masks, gloves, and protective gear."
    },
    "Oxygen Concentrators": {
        icon: "https://static.thenounproject.com/png/3992300-200.png",
        displayName: "Oxygen Concentrators",
        description: "Portable oxygen concentrators for home use."
    },
    "AI-Powered Devices": {
        icon: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png", 
        displayName: "AI-Powered Devices",
        description: "Smart wearables and AI-driven health monitors."
    },
    "Remote Monitoring Devices": {
        icon: "https://cdn-icons-png.flaticon.com/512/3209/3209072.png",
        displayName: "Remote Monitoring",
        description: "Home health tracking and monitoring devices."
    },
    "Dental Equipment": {
        icon: "https://cdn-icons-png.flaticon.com/512/2966/2966448.png",
        displayName: "Dental Equipment",
        description: "Professional dental care and hygiene tools."
    },
    "Professional Medical Devices": {
        icon: "https://cdn-icons-png.flaticon.com/512/3050/3050212.png",
        displayName: "Professional Medical Devices",
        description: "Explore products"
    },

};

export default function ShopByCategory() {
    const router = useRouter();
    const { data: categoriesResponse, isLoading, error } = useGetCategoriesQuery();

    if (isLoading) {
        return (
            <div className="py-12 px-4">
                <h2 className="text-3xl font-bold text-center mb-12 text-[#2F3375]">Shop by Category</h2>
                <div className="flex justify-center items-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-[#2F3375]" />
                </div>
            </div>
        );
    }

    if (error || !categoriesResponse?.success) {
        return (
            <div className="py-12 px-4">
                <h2 className="text-3xl font-bold text-center mb-12 text-[#2F3375]">Shop by Category</h2>
                <div className="text-center text-gray-500 py-8">
                    Unable to load categories at this time.
                </div>
            </div>
        );
    }

    const categories = categoriesResponse.data || [];

    const handleCategoryClick = (category: CategoryData) => {
        router.push(`/shop/ppe?categoryId=${category.id}&categoryName=${encodeURIComponent(category.name)}`);
    };

    return (
        <div className="py-12 px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-[#2F3375]">Shop by Category</h2>
            <div className="max-w-[1357px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                {categories.map((category: CategoryData) => {
                    // Normalize matching to be case-insensitive
                    const matchKey = Object.keys(CATEGORY_DISPLAY_DATA).find(
                        key => key.toLowerCase().trim() === category.name.toLowerCase().trim()
                    );
                    
                    const customData = (matchKey ? CATEGORY_DISPLAY_DATA[matchKey] : null) || {
                        icon: "📦",
                        displayName: category.name,
                        description: "Explore products"
                    };

                    const isUrlIcon = customData.icon.startsWith("http") || customData.icon.startsWith("/");

                    return (
                        <div
                            key={category.id}
                            onClick={() => handleCategoryClick(category)}
                            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-8 cursor-pointer group border border-transparent hover:border-sky-100"
                        >
                            <div className="text-2xl bg-sky-100 aspect-square flex items-center justify-center w-16 h-16 rounded-full mb-6 group-hover:scale-110 group-hover:bg-sky-200 transition-all duration-300">
                                {isUrlIcon ? (
                                    <img
                                        src={customData.icon}
                                        alt={customData.displayName}
                                        className="w-10 h-10 object-contain"
                                    />
                                ) : (
                                    <span>{customData.icon}</span>
                                )}
                            </div>
                            <h3 className="text-lg font-bold text-[#2F3375] mb-2">
                                {customData.displayName}
                            </h3>
                            <p className="text-sm text-gray-500 line-clamp-2">
                                {customData.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
