import type { Metadata } from "next";
import ProductDetailsClient from "./ProductDetailsClient";

type Props = {
  params: Promise<{ productId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { productId } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://eyongebot.com";

  // Fetch product details from the API for true dynamic SEO (Scalable for 8k+ products)
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`,
      { next: { revalidate: 3600 } }, // Cache for 1 hour for performance
    );
    const result = await response.json();

    if (result.success && result.data) {
      const product = result.data;
      const title = `${product.name} | E&E Medicals`;

      const cleanDescription = product.description
        ? product.description.substring(0, 160).replace(/[#*]/g, "").trim() +
          "..."
        : "Quality medical supplies and health products available at E&E Medicals.";

      const imageUrl = product.images || "/placeholder-product.png";
      const productUrl = `${baseUrl}/shop/ppe/${productId}`;

      const keywords = [
        ...(product.tags || []),
        product.category?.name,
        product.brand?.name,
        "Medical Supplies",
        "E&E Medicals",
      ].filter(Boolean) as string[];

      return {
        title,
        description: cleanDescription,
        keywords,
        alternates: {
          canonical: productUrl,
        },
        openGraph: {
          title,
          description: cleanDescription,
          url: productUrl,
          siteName: "E&E Medicals",
          images: [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: product.name,
            },
          ],
          type: "article",
        },
        twitter: {
          card: "summary_large_image",
          title,
          description: cleanDescription,
          images: [imageUrl],
        },
      };
    }
  } catch (error) {
    console.error("Error fetching metadata:", error);
  }

  return {
    title: "Product Details | E&E Medicals",
    description: "Explore our wide range of medical supplies and PPE.",
  };
}

export default async function Page({ params }: Props) {
  const { productId } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://eyongebot.com";

  let product = null;
  let jsonLd = null;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`,
      { next: { revalidate: 3600 } },
    );
    const result = await response.json();

    if (result.success && result.data) {
      product = result.data;
      jsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        image: product.images || `${baseUrl}/placeholder-product.png`,
        description: product.description
          ?.substring(0, 304)
          .replace(/[#*]/g, "")
          .trim(),
        sku: product.sku || product.id,
        brand: {
          "@type": "Brand",
          name: product.brand?.name || "E&E Medicals",
        },
        offers: {
          "@type": "Offer",
          url: `${baseUrl}/shop/ppe/${productId}`,
          priceCurrency: "USD",
          price: product.discountPrice || product.price,
          availability: product.isInStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
        },
      };
    }
  } catch (e) {
    console.error("Error fetching product for Page:", e);
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailsClient
        params={Promise.resolve({ productId })}
        initialData={product}
      />
    </>
  );
}
