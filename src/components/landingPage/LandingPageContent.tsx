"use client";
import { useGetHomeContentQuery } from "@/redux/api/homeContent/homeContentApi";

const LandingPageContent = () => {
  const { data: homeContentRes, isLoading } = useGetHomeContentQuery();
  const content = homeContentRes?.data?.[0]?.content;

  if (isLoading) {
    return (
      <div className="max-w-[1357px] mx-auto border border-gray-200 rounded-xl p-8 md:p-10 bg-white flex flex-col gap-6 animate-pulse">
        <div className="space-y-3">
          <div className="h-4 bg-gray-100 rounded w-full"></div>
          <div className="h-4 bg-gray-100 rounded w-full"></div>
          <div className="h-4 bg-gray-100 rounded w-3/4"></div>
        </div>
        <div className="space-y-4 mt-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-3">
              <div className="h-2 w-2 bg-gray-100 rounded-full mt-1.5 shrink-0"></div>
              <div className="h-4 bg-gray-100 rounded w-full"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!content) return null;

  // Smart Splitter: Identifies paragraphs and list items
  const lines = content.split("\n").filter((line) => line.trim() !== "");

  // Group lines into blocks (Paragraphs vs List)
  const blocks: { type: "paragraph" | "list"; items: string[] }[] = [];

  lines.forEach((line) => {
    const trimmed = line.trim();
    const isListItem =
      trimmed.startsWith("•") ||
      trimmed.startsWith("-") ||
      trimmed.startsWith("*") ||
      /^\d+\./.test(trimmed);

    const lastBlock = blocks[blocks.length - 1];

    if (isListItem) {
      if (lastBlock && lastBlock.type === "list") {
        lastBlock.items.push(trimmed.replace(/^[•\-*]\s*|\d+\.\s*/, ""));
      } else {
        blocks.push({
          type: "list",
          items: [trimmed.replace(/^[•\-*]\s*|\d+\.\s*/, "")],
        });
      }
    } else {
      blocks.push({ type: "paragraph", items: [trimmed] });
    }
  });
  //
  return (
    <div className="max-w-[1357px] mx-auto border border-gray-200 rounded-xl p-8 md:p-10 bg-white shadow-xs overflow-hidden">
      <div className="space-y-3">
        {blocks.map((block, idx) =>
          block.type === "paragraph" ? (
            <p
              key={idx}
              className="text-[#333] text-[15px] leading-[1.6] font-normal"
            >
              {block.items[0]}
            </p>
          ) : (
            <ul key={idx} className="space-y-2">
              {block.items.map((item, itemIdx) => (
                <li
                  key={itemIdx}
                  className="flex items-start gap-3 text-[#333] text-[15px] md:text-[16.5px] leading-[1.6]"
                >
                  <span className="text-[20px] leading-none mt-1 text-gray-800">
                    •
                  </span>
                  <span className="flex-1">{item}</span>
                </li>
              ))}
            </ul>
          ),
        )}
      </div>
    </div>
  );
};

export default LandingPageContent;
