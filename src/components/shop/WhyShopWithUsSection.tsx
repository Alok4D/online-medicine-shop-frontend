"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  AuthorizedRetailerIcon,
  AutoshipProgramIcon,
  CustomerCentricIcon,
  SafeSecureShoppingIcon,
} from "@/components/icons/whyShopWithUsIcons";

export type WhyShopItem = {
  key: string;
  title: string;
  description: string;
  icon: React.ReactNode;
};

export function WhyShopWithUsSection({
  className,
  title = "Why Shop With Us",
  items,
}: {
  className?: string;
  title?: string;
  items?: WhyShopItem[];
}) {
  const defaultItems: WhyShopItem[] = [
    {
      key: "customer-centric",
      title: "Customer Centric Approach",
      description:
        "Customer Care available 24/7 on chat and by phone 8AM – 8PM EST",
      icon: <CustomerCentricIcon className="h-14 w-14 sm:h-[70px] sm:w-[70px]" />,
    },
    {
      key: "safe-secure",
      title: "Safe, Secure Shopping",
      description:
        "We safeguard your information. Protecting Customer privacy is important to us",
      icon: <SafeSecureShoppingIcon className="h-14 w-14 sm:h-[70px] sm:w-[70px]" />,
    },
    {
      key: "authorized",
      title: "Authorized Retailer",
      description:
        "A one-stop shop for most reputed brands in medical supplies and equipment.",
      icon: <AuthorizedRetailerIcon className="h-14 w-14 sm:h-[70px] sm:w-[70px]" />,
    },
    {
      key: "autoship",
      title: "Autoship Program",
      description:
        "Save more when you schedule and receive your next order automatically",
      icon: <AutoshipProgramIcon className="h-14 w-14 sm:h-[70px] sm:w-[70px]" />,
    },
  ];

  const finalItems = items?.length ? items : defaultItems;

  return (
    <section className={cn("w-full", className)}>
      <div className="bg-[#F3F8FF] rounded-xl px-4 sm:px-8 py-8 sm:py-10">
        <h2 className="text-center text-xl sm:text-3xl font-semibold text-gray-700">
          {title}
        </h2>

        <div className="mt-6 sm:mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {finalItems.map((item) => (
            <div
              key={item.key}
              className="flex flex-col items-center text-center"
            >
              <div className="text-[#006CF9]">{item.icon}</div>
              <h3 className="mt-3 text-[12px] sm:text-sm font-semibold text-[#006CF9]">
                {item.title}
              </h3>
              <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-gray-600 max-w-[240px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

