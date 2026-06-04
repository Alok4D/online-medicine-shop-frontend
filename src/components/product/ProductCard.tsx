"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  useAddToCartMutation,
  useGetCartQuery,
} from "@/redux/api/cart/cartApi";
import { toast } from "sonner";
import { getErrorMessage } from "@/hooks/getErrorMessage";
import { usePathname } from "next/navigation";
import { useGetMeQuery } from "@/redux/api/auth/authApi";
import { addToGuestCart, getGuestCart } from "@/lib/cartUtils";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";


export interface ProductCardProps {
  id: string;
  image: string;
  brand: string;
  name: string;
  rating: number;
  reviewCount: number;
  price: number;
  oldPrice?: string;
  isBestselling?: boolean;
  className?: string;
  stock?: number;
  isInStock?: boolean;
}

export function ProductCard({
  id,
  image,
  brand,
  name,
  rating,
  reviewCount,
  price,
  oldPrice,
  isBestselling = false,
  className,
  stock,
  isInStock = true,
}: ProductCardProps) {
  const pathname = usePathname();
  // Add to cart mutation
  const [addToCart, { isLoading: isAddingToCart }] = useAddToCartMutation();

  const hasAccessToken = useSelector((state: RootState) => !!state.user.accessToken);

  // Fetch current user
  const { data: currentUserResponse } = useGetMeQuery(undefined, {
    skip: !hasAccessToken,
  });
  const user = currentUserResponse?.data;

  // Check if product is already in cart
  const { data: cartResponse } = useGetCartQuery(undefined, { skip: !user });
  const cartItems = user ? (cartResponse?.data?.items || []) : [];
  
  // Guest cart check
  const guestCart = !user ? getGuestCart() : [];
  const isInGuestCart = !user && guestCart.some((item) => item.productId === id);
  const guestCartItem = !user ? guestCart.find((item) => item.productId === id) : null;

  const isInCart = user ? cartItems.some((item) => item.productId === id) : isInGuestCart;
  const cartItem = user ? cartItems.find((item) => item.productId === id) : guestCartItem;
  const currentCartQuantity = cartItem?.quantity || 0;


  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Check stock availability
    if (!isInStock) {
      toast.error("This product is out of stock!");
      return;
    }

    // Check if adding 1 more would exceed stock
    const newQuantity = currentCartQuantity + 1;
    if (stock !== undefined && newQuantity > stock) {
      toast.error(
        `Only ${stock} item(s) available in stock. You already have ${currentCartQuantity} in cart.`,
      );
      return;
    }

    try {
      if (!user) {
        addToGuestCart(id, 1);
        toast.success("Product added to cart!");
        return;
      }

      await addToCart({
        productId: id,
        quantity: 1,
      }).unwrap();
      toast.success("Product added to cart successfully!");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }

  };

  // Generate star rating display
  const renderStars = () => {
    return Array.from({ length: 5 }).map((_, i) => {
      const starValue = i + 1;
      const isFull = starValue <= Math.floor(rating);
      const isHalf = starValue === Math.ceil(rating) && rating % 1 >= 0.5;

      return (
        <div key={i} className="relative h-3 w-3 sm:h-4 sm:w-4 shrink-0">
          {/* Background Star (Gray fill as "empty" state) */}
          <Star className="h-full w-full text-gray-300 fill-none" />

          {/* Foreground Star (Orange fill for rated portion) */}
          {isFull ? (
            <Star className="absolute inset-0 h-full w-full text-orange-400 fill-orange-400" />
          ) : isHalf ? (
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: '50%' }}
            >
              <Star className="h-full w-full text-orange-400 fill-orange-400" />
            </div>
          ) : null}
        </div>
      );
    });
  };

  return (
    <Link
      href={`/shop/ppe/${id}`}
      className={cn(
        "bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col group h-full w-full",
        className,
      )}
    >
      {/* Product Image Container */}
      <div className="relative w-full aspect-square bg-gray-100 overflow-hidden shrink-0">
        {image && image !== "/placeholder-product.png" ? (
          <Image
            src={image}
            alt={name || "Product image"}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%239ca3af' font-size='12'%3EProduct%3C/text%3E%3C/svg%3E";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <span className="text-gray-400 text-sm">No Image</span>
          </div>
        )}

        {/* Bestselling Badge */}

        {isBestselling && (
          <div className="absolute top-2 left-2 bg-green-500 border-2 border-white rounded-full px-2 py-1 flex items-center gap-1 z-10 shadow-sm">
            <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-white text-white" />
            <span className="text-[10px] sm:text-xs font-bold text-white uppercase">
              Bestselling
            </span>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col relative">
        {/* Brand */}
        {brand ? (
          <p className="text-xs sm:text-sm text-gray-500 mb-1 truncate">{brand}</p>
        ) : (
          <div className="h-4 sm:h-5 mb-1"></div>
        )}

        {/* Product Name */}
        {name && (
          <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 line-clamp-3 leading-tight h-15 sm:h-18">
            {name}
          </h3>
        )}

        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center gap-0.5">{renderStars()}</div>
          <span className="text-xs sm:text-sm text-gray-500 ml-1 font-medium">
            {rating > 0 ? rating.toFixed(1) : "0.0"} ({reviewCount})
          </span>
        </div>

        {/* Price and Add to Cart Button */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2 flex-wrap">
            {price !== undefined && price !== null && (
              <span className="text-base sm:text-lg md:text-xl font-bold text-gray-900">
                ${price.toFixed(2)}
              </span>
            )}
            {oldPrice && (
              <span className="text-xs sm:text-sm text-gray-500 line-through">
                {oldPrice}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          {/* Add to Cart Button - hide on Home page, show on others */}
          {pathname !== "/" && (
            <button
              onClick={handleAddToCart}
              disabled={
                isAddingToCart ||
                !isInStock ||
                (stock !== undefined && currentCartQuantity >= stock)
              }
              className={cn(
                "rounded-md p-2 sm:p-2.5 transition-colors flex items-center justify-center shrink-0 disabled:opacity-50 disabled:cursor-not-allowed",
                isInCart
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white",
              )}
              aria-label={`Add ${name} to cart`}
            >
              {isAddingToCart ? (
                <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
              ) : (
                <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
              )}
            </button>
          )}

        </div>
      </div>
    </Link>
  );
}
