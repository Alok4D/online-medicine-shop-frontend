import type { Metadata } from "next";
import PPEPageClient from "./PPEPageClient";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const categoryMetadataMap: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  "69896086c71ed24ec937f881": {
    title: "Medline Disposable Underpads | Incontinence Protection",
    description:
      "Keep surfaces dry with Medline disposable underpads. Soft, absorbent, and ideal incontinence underpads for hospitals, nursing homes, and home use.",
    keywords: ["disposable underpads"],
  },
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const params = await searchParams;
  const categoryId = params.categoryId as string;
  const searchTerm = params.searchTerm as string;

  // Check if we have hardcoded metadata for this category ID
  if (categoryId && categoryMetadataMap[categoryId]) {
    return {
      title: categoryMetadataMap[categoryId].title,
      description: categoryMetadataMap[categoryId].description,
      keywords: categoryMetadataMap[categoryId].keywords,
    };
  }

  // Handle Search results metadata
  if (searchTerm) {
    return {
      title: `Search results for "${searchTerm}" | E&E Medicals`,
      description: `Browse our collection of medical supplies related to ${searchTerm}. High quality and affordable healthcare products.`,
    };
  }

  // Default PPE shop metadata
  return {
    title: "Shop Medical Supplies & PPE | E&E Medicals",
    description:
      "Browse our extensive catalog of medical supplies, PPE, and healthcare equipment. Quality products for professionals and individuals.",
    keywords: ["medical supplies", "PPE", "healthcare equipment"],
  };
}

export default function Page() {
  return <PPEPageClient />;
}
