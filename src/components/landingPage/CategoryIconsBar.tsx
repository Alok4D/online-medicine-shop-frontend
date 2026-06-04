import React from 'react';
import SupplyStore from './SupplyStore';
import Marquee from 'react-fast-marquee';

interface Category {
    id: string;
    name: string;
    icon: string;
}

const categories: Category[] = [
    { id: "ppe", name: "PPE", icon: "/ppe.png" },
    { id: "diagnostics", name: "Diagnostics", icon: "/digonostic.png" },
    { id: "syringes", name: "Syringes", icon: "/syrig.png" },
    { id: "iv", name: "IV", icon: "/iv.png" },
    { id: "respiratory", name: "Respiratory", icon: "/respiratory.png" },
    { id: "wellness", name: "Wellness", icon: "/wellness.png" },
    { id: "fitness", name: "Fitness", icon: "/fitness.png" },
];

export default function MedicalSupplySection() {
    return (
        <div className="w-full bg-gray-50 py-8 md:py-16 px-4">
            <div className="">
                <h2 className="text-3xl font-semibold text-center text-gray-700 ">
                    Leading Medical Supply Store
                </h2>

                <Marquee  speed={50} direction="left">
                    {categories.map((category) => (
                        <SupplyStore key={category.id} category={category} />
                    ))}
                </Marquee>

            </div>
        </div>
    );
}
