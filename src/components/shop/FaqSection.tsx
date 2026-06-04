"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useGetAllFAQsQuery } from "@/redux/api/contentFaq/contentFaqApi";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export function FaqSection({
  className,
  title = "Frequently asked questions",
  items,
  defaultOpenId,
}: {
  className?: string;
  title?: string;
  items?: FaqItem[];
  defaultOpenId?: string;
}) {
  const { data: faqData } = useGetAllFAQsQuery();
  
  const fetchedItems: FaqItem[] = React.useMemo(() => {
    if (faqData?.data) {
      return faqData.data
        .filter((item) => item.isActive)
        .map((item) => ({
          id: item.id,
          question: item.question,
          answer: item.answer,
        }));
    }
    return [];
  }, [faqData]);

  const defaultItems: FaqItem[] = [
    {
      id: "wound-wet",
      question: "Is it okay to get my wound wet in the shower?",
      answer:
        "Getting your wound wet is a matter of concern when you have exposed bones, staples, or stitches. If you have been told to keep it dry by your doctor, it is advisable to cover your wound when taking a shower. You can use a plastic bag to keep the dry while you shower.",
    },
    {
      id: "skin-color",
      question: "Should I be concerned if an area of my skin shows a change in color?",
      answer:
        "A change in skin color can happen for many reasons (irritation, pressure, infection, or reduced blood flow). If the area is painful, warm, swollen, or worsening—or if you have diabetes or poor circulation—contact a healthcare professional.",
    },
  ];

  // Prioritize passed items, then fetched API items, then default static items
  const displayItems = items?.length 
    ? items 
    : (fetchedItems.length > 0 ? fetchedItems : defaultItems);

  const [openId, setOpenId] = React.useState<string | null>(
    defaultOpenId ?? displayItems[0]?.id ?? null
  );

  // Sync openId when items change (e.g. from loading state to loaded)
  React.useEffect(() => {
    if (!openId && displayItems.length > 0) {
      setOpenId(displayItems[0].id);
    }
  }, [displayItems, openId]);

  return (
    <section className={cn("w-full", className)}>
      <h2 className="text-center text-2xl sm:text-4xl font-semibold text-gray-900">
        {title}
      </h2>

      <div className="mt-6 sm:mt-10">
        {displayItems.map((item, idx) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={cn(
                "py-4 sm:py-6",
                idx === 0 ? "" : "border-t border-gray-200"
              )}
            >
              <button
                type="button"
                className="w-full flex items-center justify-between gap-4 text-left"
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
              >
                <span className="text-sm sm:text-base font-semibold text-gray-900">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-gray-700 transition-transform duration-200 shrink-0",
                    isOpen ? "rotate-180" : "rotate-0"
                  )}
                />
              </button>

              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="mt-3 text-[11px] sm:text-sm text-gray-600 leading-relaxed max-w-[980px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

