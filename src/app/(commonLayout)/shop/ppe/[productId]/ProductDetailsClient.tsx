"use client";

import { useState, use, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Star, ShoppingCart, Minus, Plus, Loader2, Loader } from "lucide-react";
import {
  ProductDescriptionAndReviews,
  IReview,
} from "@/components/product/ProductDescriptionAndReviews";
import { RelatedProductCard } from "../../../../../components/product/RelatedProductCard";
import { calculateAverageRating, parseProductImages, cn } from "@/lib/utils";
import {
  useGetProductByIdQuery,
  useGetProductsQuery,
  ProductData,
} from "@/redux/api/product/productApi";
import { useGetReviewsQuery } from "@/redux/api/review/reviewApi";
import {
  useAddToCartMutation,
  useGetCartQuery,
  useUpdateCartItemMutation,
} from "@/redux/api/cart/cartApi";
import { toast } from "sonner";
import { getErrorMessage } from "@/hooks/getErrorMessage";
import { useGetMeQuery } from "@/redux/api/auth/authApi";
import { addToGuestCart, getGuestCart, updateGuestCartItem } from "@/lib/cartUtils";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";


export default function ProductDetailsClient({
  params,
  initialData,
}: {
  params: Promise<{ productId: string }>;
  initialData?: ProductData | null;
}) {
  const router = useRouter();
  const { productId } = use(params);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [cartItemId, setCartItemId] = useState<string | null>(null);
  const [isAddToCartLoading, setIsAddToCartLoading] = useState(false);
  const [isBuyNowLoading, setIsBuyNowLoading] = useState(false);

  // Get user from Redux state for initial check
  const hasAccessToken = useSelector((state: RootState) => !!state.user.accessToken);

  // Fetch current user
  const { data: currentUserResponse } = useGetMeQuery(undefined, {
    skip: !hasAccessToken,
  });
  const user = currentUserResponse?.data;


  // Fetch product details - Skip if we already have initialData from server
  const {
    data: productResponse,
    isLoading: isQueryLoading,
    isError,
    error,
  } = useGetProductByIdQuery(productId);

  const product = productResponse?.data || initialData;
  const isLoading = isQueryLoading && !initialData;

  // Fetch cart to check if product is already in cart
  const { data: cartResponse } = useGetCartQuery();
  const cartItems = cartResponse?.data?.items || [];

  // Add to cart and update cart mutations
  const [addToCart, { isLoading: isAddingToCart }] = useAddToCartMutation();
  const [updateCartItem, { isLoading: isUpdatingCart }] =
    useUpdateCartItemMutation();

  // Check if product is in cart and sync quantity
  useEffect(() => {
    if (user && product) {
      if (cartItems.length > 0) {
        const existingCartItem = cartItems.find(
          (item) => item.productId === product.id,
        );
        if (existingCartItem) {
          setCartItemId(existingCartItem.cartItemId);
          setQuantity(existingCartItem.quantity);
        } else {
          setCartItemId(null);
        }
      } else {
        setCartItemId(null);
      }
    } else if (product && !user) {
      // Guest user logic
      const guestCart = getGuestCart();
      const existingGuestItem = guestCart.find(
        (item) => item.productId === product.id,
      );
      if (existingGuestItem) {
        setCartItemId("guest");
        setQuantity(existingGuestItem.quantity);
      } else {
        setCartItemId(null);
      }
    }
  }, [product, cartItems, user, hasAccessToken]);


  // Fetch related products (same category)
  const { data: relatedProductsResponse } = useGetProductsQuery(
    product?.categoryId
      ? {
          categoryId: product.categoryId,
          page: 1,
          limit: 4,
        }
      : undefined,
    { skip: !product?.categoryId },
  );

  const relatedProducts =
    relatedProductsResponse?.data?.filter((p) => p.id !== productId) || [];

  const handleQuantityChange = async (delta: number) => {
    const newQuantity = Math.max(1, quantity + delta);
    setQuantity(newQuantity);

    // If guest user, update guest cart
    if (!user && cartItemId === "guest" && product) {
      updateGuestCartItem(product.id, newQuantity);
      return;
    }

    // If product is already in cart, update cart immediately
    if (cartItemId && product && user) {
      try {
        await updateCartItem({
          cartItemId,
          quantity: newQuantity,
        }).unwrap();
      } catch (error) {
        // Revert quantity on error
        setQuantity(quantity);
        toast.error(getErrorMessage(error));
      }
    }
  };


  const handleAddToCart = async () => {
    if (!product) return;

    if (!user) {
      addToGuestCart(product.id, quantity);
      toast.success("Product added to cart!");
      router.push("/cart");
      return;
    }

    setIsAddToCartLoading(true);
    try {
      if (cartItemId && cartItemId !== "guest") {
        // Product already in cart, just navigate to cart page
        router.push("/cart");
      } else {
        // Product not in cart, add it then navigate to cart page
        await addToCart({
          productId: product.id,
          quantity: quantity,
        }).unwrap();
        toast.success("Product added to cart successfully!");
        router.push("/cart");
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsAddToCartLoading(false);
    }
  };


  const handleBuyNow = async () => {
    if (!product) return;

    if (!user) {
      addToGuestCart(product.id, quantity);
      router.push("/login?redirect=/checkout");
      return;
    }


    setIsBuyNowLoading(true);
    try {
      if (cartItemId && cartItemId !== "guest") {
        // Product already in cart, check if quantity needs to be updated
        const existingCartItem = cartItems.find(
          (item) => item.productId === product.id,
        );
        if (existingCartItem && existingCartItem.quantity !== quantity) {
          // Update quantity if different
          await updateCartItem({
            cartItemId,
            quantity: quantity,
          }).unwrap();
        }
        // Navigate to checkout (will use cart items)
        router.push("/checkout");
      } else {
        // Product not in cart, add it then navigate to checkout
        await addToCart({
          productId: product.id,
          quantity: quantity,
        }).unwrap();
        toast.success("Product added to cart!");
        // Navigate to checkout (will use cart items)
        router.push("/checkout");
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsBuyNowLoading(false);
    }
  };


  const totalPrice = product
    ? `$${((product.discountPrice !== null && product.discountPrice !== undefined ? product.discountPrice : product.price) * quantity).toFixed(2)}`
    : "$0.00";

  // Generate star rating display
  const renderStars = (ratingValue: number) => {
    return Array.from({ length: 5 }).map((_, i) => {
      const starValue = i + 1;
      const isFull = starValue <= Math.floor(ratingValue);
      const isHalf =
        starValue === Math.ceil(ratingValue) && ratingValue % 1 >= 0.5;

      return (
        <div key={i} className="relative h-5 w-5 shrink-0">
          {/* Background Star (Gray fill as "empty" state) */}
          <Star className="h-full w-full text-gray-300 fill-none" />

          {/* Foreground Star (Orange fill for rated portion) */}
          {isFull ? (
            <Star className="absolute inset-0 h-full w-full text-orange-400 fill-orange-400" />
          ) : isHalf ? (
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: "50%" }}
            >
              <Star className="h-5 w-5 text-orange-400 fill-orange-400" />
            </div>
          ) : null}
        </div>
      );
    });
  };

  // Fetch reviews for rating summary
  const { data: reviewsResponse } = useGetReviewsQuery(productId);
  const { averageRating, totalReviews } = useMemo(() => {
    const reviews: IReview[] = reviewsResponse?.data ?? [];

    if (reviews.length === 0) {
      return { averageRating: 0, totalReviews: 0 };
    }

    const total = reviews.reduce((acc, rev) => acc + rev.rating, 0);

    return {
      averageRating: Number((total / reviews.length).toFixed(1)),
      totalReviews: reviews.length,
    };
  }, [reviewsResponse?.data]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-2">
            {error && "message" in error
              ? String(error.message)
              : "Product not found"}
          </p>
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:underline"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1357px] w-[95%] mx-auto py-6">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              {
                label: product.category?.name || "Products",
                href: product.categoryId
                  ? `/shop/ppe?categoryId=${product.categoryId}`
                  : "/shop/ppe",
              },
              { label: product.name },
            ]}
          />
        </div>

        {/* Main Product Content - Two Column Layout */}
        <div className="">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Left Section - Product Image & Gallery */}
            <div className="flex flex-col gap-4">
              <div className="relative w-full aspect-square bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
                <Image
                  src={parseProductImages(product.images, product.multipleImages)[activeImageIndex] || "/placeholder-product.png"}
                  alt={product.name}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src =
                      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect width='400' height='400' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%239ca3af' font-size='16'%3EProduct Image%3C/text%3E%3C/svg%3E";
                  }}
                />
              </div>

              {/* Thumbnails */}
              {parseProductImages(product.images, product.multipleImages).length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {parseProductImages(product.images, product.multipleImages).map((image, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={cn(
                        "relative w-20 h-20 rounded-md overflow-hidden border-2 transition-all",
                        activeImageIndex === idx ? "border-[#006CF9]" : "border-gray-200 hover:border-gray-300"
                      )}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} - thumbnail ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>


            {/* Right Section - Product Details Panel */}
            <div className="bg-[#F3F8FF] rounded-lg p-6 lg:p-8 border border-gray-200 flex flex-col h-fit">
              {/* Category Tag */}
              {product.category && (
                <div className="mb-4">
                  <span className="inline-block border border-gray-400 text-gray-700 text-sm font-medium px-3 py-1.5 rounded-md">
                    {product.category.name}
                  </span>
                </div>
              )}

              {/* Product Title */}
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Bestselling Badge */}
              {product.soldCount > 100 && (
                <div className="mb-5 inline-flex items-center gap-1.5 bg-green-500 text-white px-3.5 py-1.5 rounded-full w-fit">
                  <Star className="h-3.5 w-3.5 fill-white text-white" />
                  <span className="text-sm font-semibold">Bestselling</span>
                </div>
              )}

              {/* Brand Information */}
              {product.brand && (
                <div className="mb-4">
                  <span className="text-base text-gray-700">
                    Brand:{" "}
                    <Link
                      href={`/shop/ppe?brandId=${product.brandId}`}
                      className="text-[#006CF9] hover:text-[#0058cc] hover:underline font-medium"
                    >
                      {product.brand.name}
                    </Link>
                  </span>
                </div>
              )}

              {/* Star Rating */}
              <div className="flex items-center gap-2 mb-5">
                <div className="flex items-center gap-0.5">
                  {renderStars(averageRating)}
                </div>
                <span className="text-base text-gray-700">
                  {averageRating > 0 ? averageRating.toFixed(1) : "0.0"} (
                  {totalReviews} reviews)
                </span>
              </div>

              {/* Pricing */}
              <div className="mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-3xl lg:text-4xl font-bold text-[#006CF9]">
                    $
                    {(product.discountPrice !== null &&
                    product.discountPrice !== undefined
                      ? product.discountPrice
                      : product.price
                    ).toFixed(2)}
                  </span>
                  {product.discountPrice !== null &&
                    product.discountPrice !== undefined && (
                      <span className="text-lg text-gray-500 line-through">
                        ${product.price.toFixed(2)}
                      </span>
                    )}
                </div>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                <span
                  className={`text-base font-medium ${
                    product.isInStock ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {product.isInStock
                    ? `In Stock (${product.stock} available)`
                    : "Out of Stock"}
                </span>
              </div>

              {/* Special Requirements / Rx Notification */}
              <div className="mb-6 p-5 bg-[#F0F7FF] border border-blue-100 rounded-xl shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/20 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110 duration-500"></div>

                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="shrink-0 w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-[#006CF9]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <span className="text-[#006CF9] font-bold text-xs uppercase tracking-[0.15em]">
                        Contact Support
                      </span>
                    </div>

                    <div className="grid gap-2.5 pl-0.5">
                        <Link href="/contact-us">
                          <div className="flex items-center gap-3 group/item">
                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                            <p className="text-gray-800 font-bold text-[15px] group-hover/item:text-[#006CF9] transition-colors">
                              Contact us for best pricing
                            </p>
                          </div>
                        </Link>

                      {(product.category?.name === "Oxygen Concentrators" || product.isRxRequired) && (
                        <div className="flex items-center gap-3 group/item">
                          <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                          <p className="text-red-600 font-bold text-[15px]">
                            Prescription (Rx) Required to Purchase
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              {/* Quantity Selector & Total */}
              <div className="flex flex-wrap gap-10 items-center mb-10">
                <div className="flex items-center justify-between gap-3">
                  <label className="text-base font-semibold text-gray-900">
                    Quantity :
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(-1)}
                      className="p-2.5 hover:bg-gray-100 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4 text-gray-700" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={async (e) => {
                        const val = parseInt(e.target.value) || 1;
                        const newQuantity = Math.max(1, val);
                        setQuantity(newQuantity);

                        // If product is already in cart, update cart immediately
                        if (cartItemId && product) {
                          try {
                            await updateCartItem({
                              cartItemId,
                              quantity: newQuantity,
                            }).unwrap();
                          } catch (error) {
                            // Revert quantity on error
                            setQuantity(quantity);
                            toast.error(getErrorMessage(error));
                          }
                        }
                      }}
                      className="w-16 pl-4 text-center text-base font-semibold text-gray-900 border-x border-gray-300 outline-none bg-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(1)}
                      disabled={!product.isInStock || quantity >= product.stock}
                      className="p-2.5 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4 text-gray-700" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-base font-semibold text-gray-900">
                    Total :
                  </span>
                  <span className="text-xl font-bold text-[#006CF9]">
                    {totalPrice}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-auto">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAddToCart();
                  }}
                  disabled={
                    !product.isInStock ||
                    isAddingToCart ||
                    isUpdatingCart ||
                    isAddToCartLoading ||
                    isBuyNowLoading
                  }
                  className="flex-1 flex items-center justify-center gap-2 bg-white border border-[#006CF9] text-[#006CF9] font-semibold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAddToCartLoading ? (
                    <>
                      <Loader className="h-5 w-5 animate-spin" />
                      <span>Adding...</span>
                    </>
                  ) : cartItemId ? (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      <span>In Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBuyNow();
                  }}
                  disabled={
                    !product.isInStock ||
                    isAddingToCart ||
                    isUpdatingCart ||
                    isAddToCartLoading ||
                    isBuyNowLoading
                  }
                  className="flex-1 bg-[#006CF9] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#0058cc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isBuyNowLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader className="h-5 w-5 animate-spin" />
                      <span>Processing...</span>
                    </div>
                  ) : (
                    "Buy Now"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description & Reviews Section */}
        <div className="sm:mt-20 mt-8">
          <ProductDescriptionAndReviews
            productId={productId}
            description={product.description}
            specifications={product.specifications ?? undefined}
          />
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-14">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Related Products
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.slice(0, 4).map((relatedProduct) => {
                const relatedCurrentPrice =
                  relatedProduct.discountPrice !== null &&
                  relatedProduct.discountPrice !== undefined
                    ? relatedProduct.discountPrice
                    : relatedProduct.price;
                return (
                  <RelatedProductCard
                    key={relatedProduct.id}
                    id={relatedProduct.id}
                    image={parseProductImages(relatedProduct.images, relatedProduct.multipleImages)[0] || "/placeholder-product.png"}
                    brand={relatedProduct.brand?.name || "Unknown Brand"}
                    name={relatedProduct.name}
                    rating={calculateAverageRating(relatedProduct.reviews)}
                    reviewCount={relatedProduct._count?.reviews || 0}
                    currentPrice={`$${relatedCurrentPrice.toFixed(2)}`}
                    stock={relatedProduct.stock}
                    isInStock={relatedProduct.isInStock}
                  />

                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
