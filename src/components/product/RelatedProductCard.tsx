"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAddToCartMutation, useGetCartQuery } from "@/redux/api/cart/cartApi";
import { toast } from "sonner";
import { getErrorMessage } from "@/hooks/getErrorMessage";
import { useGetMeQuery } from "@/redux/api/auth/authApi";
import { addToGuestCart, getGuestCart } from "@/lib/cartUtils";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";


export interface RelatedProductCardProps {
  id: string;
  image: string;
  brand: string;
  name: string;
  rating: number;
  reviewCount: number;
  currentPrice: string;
  className?: string;
  stock?: number;
  isInStock?: boolean;
}

export function RelatedProductCard({
  id,
  image,
  brand,
  name,
  rating,
  reviewCount,
  currentPrice,
  className,
  stock,
  isInStock = true,
}: RelatedProductCardProps) {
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
  const guestCartItem = !user ? guestCart.find((item) => item.productId === id) : null;

  const cartItem = user ? cartItems.find((item) => item.productId === id) : guestCartItem;
  const currentCartQuantity = cartItem?.quantity || 0;
  


  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isInStock) {
      toast.error("This product is out of stock!");
      return;
    }

    const newQuantity = currentCartQuantity + 1;
    if (stock !== undefined && newQuantity > stock) {
      toast.error(
        `Only ${stock} item(s) available in stock. You already have ${currentCartQuantity} in cart.`
      );
      return;
    }

    try {
      if (!user) {
        addToGuestCart(id, 1);
        toast.success("Product added to cart successfully!");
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

  const renderStars = () => {
    return Array.from({ length: 5 }).map((_, i) => {
      const starValue = i + 1;
      const isFull = starValue <= Math.floor(rating);
      const isHalf = starValue === Math.ceil(rating) && rating % 1 >= 0.5;

      return (
        <div key={i} className="relative h-3.5 w-3.5 shrink-0">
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
        "block rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white max-w-xs",
        className
      )}
    >
      <div className="p-4 pb-0">
        <div className="relative w-full aspect-4/3 rounded-xl overflow-hidden bg-white">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 80vw, 260px"
          />
        </div>
      </div>

      <div className="px-4 pt-4 pb-4 flex flex-col gap-1">
        <p className="text-xs text-gray-500">{brand}</p>
        <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2">
          {name}
        </h3>

        <div className="mt-1 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">{renderStars()}</div>
          <span className="text-xs text-gray-500 font-medium">
            {rating > 0 ? rating.toFixed(1) : "0.0"} ({reviewCount})
          </span>
        </div>

        <p className="mt-1 text-base font-bold text-gray-900">
          {currentPrice}
        </p>

        <button
          onClick={handleAddToCart}
          disabled={
            isAddingToCart ||
            !isInStock ||
            (stock !== undefined && currentCartQuantity >= stock)
          }
          className={cn(
            "mt-3 w-full flex items-center justify-center gap-2 rounded-lg text-white text-sm font-semibold py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
            cartItem
              ? "bg-green-600 hover:bg-green-700"
              : "bg-[#006CF9] hover:bg-[#0058cc]"
          )}
        >
          {isAddingToCart ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ShoppingCart className="h-4 w-4" />
          )}
          <span>
            {isAddingToCart
              ? "Adding..."
              : cartItem
                ? "In Cart"
                : "Add to Cart"}
          </span>
        </button>
      </div>
    </Link>
  );
}

