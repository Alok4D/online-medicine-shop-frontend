"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Minus, Plus, Trash2, Loader2 } from "lucide-react";
import {
  useGetCartQuery,
  useUpdateCartItemMutation,
  useRemoveCartItemMutation,
  CartItem,
} from "@/redux/api/cart/cartApi";
import { toast } from "sonner";
import { getErrorMessage } from "@/hooks/getErrorMessage";
import { useGetMeQuery } from "@/redux/api/auth/authApi";
import { getGuestCart, updateGuestCartItem, removeGuestCartItem } from "@/lib/cartUtils";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useGetProductsQuery, useGetProductByIdQuery } from "@/redux/api/product/productApi";
import { parseProductImages } from "@/lib/utils";


// Helper Component to handle individual cart item rendering and fetching
function CartItemRow({ 
  item, 
  onQuantityChange, 
  onRemove, 
  isUpdating, 
  isRemoving 
}: { 
  item: Partial<CartItem> & { productId: string; quantity: number; cartItemId: string }, 
  onQuantityChange: (id: string, q: number) => void, 
  onRemove: (id: string) => void,
  isUpdating: boolean,
  isRemoving: boolean
}) {
  // If we don't have enough details (happens for guest items if bulk fetch missed it)
  // we fetch them individually. Server items already have details.
  const shouldFetchDetails = !item.name && item.productId;
  const { data: productResponse, isLoading } = useGetProductByIdQuery(item.productId, { skip: !shouldFetchDetails });
  
  const product = productResponse?.data;
  const name = item.name || product?.name || "Loading product...";
  const price = item.price || product?.discountPrice || product?.price || 0;
  
  let image = item.image;
  if (!image && product) {
    const pImages = parseProductImages(product.images, product.multipleImages);
    image = pImages.length > 0 ? pImages[0] : "";
  }

  const itemTotal = item.itemTotal || (price * item.quantity);

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Product Image */}
      <div className="relative w-full sm:w-24 h-24 rounded-lg overflow-hidden bg-white shrink-0 border border-gray-100">
        {(isLoading) ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-50">
            <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
          </div>
        ) : (
          <Image
            src={image || "/placeholder-product.png"}
            alt={name}
            fill
            className="object-contain"
            sizes="96px"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%239ca3af' font-size='12'%3EProduct%3C/text%3E%3C/svg%3E";
            }}
          />
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <h3 className="text-base font-semibold text-gray-900 mb-1">
            {name}
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            Price: ${price.toFixed(2)}
          </p>
          <p className="text-base font-bold text-gray-900">
            Item Total: ${itemTotal.toFixed(2)}
          </p>
        </div>

        {/* Quantity Selector & Delete */}
        <div className="flex items-center gap-4">
          {/* Delete Button */}
          <button
            onClick={() => onRemove(item.cartItemId)}
            disabled={isRemoving}
            className="text-red-600 hover:text-red-700 transition-colors self-start sm:self-center sm:mt-0 mt-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Remove item"
          >
            {isRemoving ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Trash2 className="h-5 w-5" />
            )}
          </button>

          {/* Quantity Selector */}
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => onQuantityChange(item.cartItemId, item.quantity - 1)}
              disabled={isUpdating || item.quantity <= 1}
              className="p-2 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4 text-gray-700" />
            </button>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 1;
                onQuantityChange(item.cartItemId, val);
              }}
              disabled={isUpdating}
              className="w-10 pl-4 text-center text-sm font-semibold text-gray-900 border-x border-gray-300 outline-none bg-white disabled:opacity-50"
            />
            <button
              type="button"
              onClick={() => onQuantityChange(item.cartItemId, item.quantity + 1)}
              disabled={isUpdating}
              className="p-2 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function CartPage() {
  const hasAccessToken = useSelector((state: RootState) => !!state.user.accessToken);

  // Fetch current user
  const { data: currentUserResponse } = useGetMeQuery(undefined, {
    skip: !hasAccessToken,
  });
  const user = currentUserResponse?.data;

  // Fetch cart data from API
  const {
    data: cartResponse,
    isLoading: isLoadingCart,
    isError: isCartError,
    error: cartError,
  } = useGetCartQuery(undefined, { skip: !user });


  const [updateCartItem, { isLoading: isUpdating }] = useUpdateCartItemMutation();
  const [removeCartItem, { isLoading: isRemoving }] = useRemoveCartItemMutation();

  const [guestCartItems, setGuestCartItems] = useState(getGuestCart());

  // Sync guest cart items from localStorage on mount and when changed
  useEffect(() => {
    const handleUpdate = () => {
      setGuestCartItems(getGuestCart());
    };
    window.addEventListener("guestCartUpdated", handleUpdate);
    // Also update on mount to be safe
    handleUpdate();
    return () => window.removeEventListener("guestCartUpdated", handleUpdate);
  }, []);

  // Fetch all products to match guest cart items
  const { data: allProductsResponse, isLoading: isLoadingProducts } = useGetProductsQuery(
    { limit: 1000 }, 
    { skip: !!user }
  );
  const allProducts = allProductsResponse?.data || [];

  // Format guest items with product details
  const guestFormattedItems = useMemo(() => {
    return guestCartItems.map(guestItem => {
      try {
        const product = allProducts.find(p => p.id === guestItem.productId);
        
        // If product not found, we still return a placeholder object so it shows in the UI
        if (!product) {
          return {
            cartItemId: `guest-${guestItem.productId}`,
            productId: guestItem.productId,
            name: "", // Will be fetched by sub-component
            image: "",
            price: 0,
            quantity: guestItem.quantity,
            itemTotal: 0
          };
        }

        const pImages = parseProductImages(product.images, product.multipleImages);
        const image = pImages.length > 0 ? pImages[0] : "";

        return {
          cartItemId: `guest-${product.id}`,
          productId: product.id,
          name: product.name,
          image: image,
          price: product.discountPrice || product.price,
          quantity: guestItem.quantity,
          itemTotal: (product.discountPrice || product.price) * guestItem.quantity
        };
      } catch (err) {
        console.error("Error formatting guest cart item", err);
        return {
          cartItemId: `guest-${guestItem.productId}`,
          productId: guestItem.productId,
          name: "Error loading item",
          image: "",
          price: 0,
          quantity: guestItem.quantity,
          itemTotal: 0
        };
      }
    });
  }, [guestCartItems, allProducts]);


  const cartItems = user ? (cartResponse?.data?.items || []) : guestFormattedItems;
  const cartSummary = cartResponse?.data?.summary;

  // Debugging logs
  useEffect(() => {
    console.log("Cart Status:", {
      isUserLoggedIn: !!user,
      guestCartItemsCount: guestCartItems.length,
      allProductsFetchedCount: allProducts.length,
      finalCartItemsCount: cartItems.length,
      cartItemsData: cartItems
    });
  }, [user, guestCartItems, allProducts, cartItems]);




  const handleQuantityChange = async (cartItemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    if (cartItemId.startsWith("guest-")) {
      const productId = cartItemId.replace("guest-", "");
      updateGuestCartItem(productId, newQuantity);
      setGuestCartItems(getGuestCart());
      window.dispatchEvent(new Event("guestCartUpdated"));
      toast.success("Cart updated successfully!");
      return;
    }

    try {
      await updateCartItem({
        cartItemId,
        quantity: newQuantity,
      }).unwrap();
      toast.success("Cart updated successfully!");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleRemoveItem = async (cartItemId: string) => {
    if (cartItemId.startsWith("guest-")) {
      const productId = cartItemId.replace("guest-", "");
      removeGuestCartItem(productId);
      setGuestCartItems(getGuestCart());
      window.dispatchEvent(new Event("guestCartUpdated"));
      toast.success("Item removed from cart");
      return;
    }

    try {
      await removeCartItem(cartItemId).unwrap();
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };


  // Manual summary calculation for guest user
  const guestSubtotal = guestFormattedItems.reduce((acc, item) => acc + item.itemTotal, 0);
  const guestShipping = guestSubtotal > 100 || guestSubtotal === 0 ? 0 : 15; // Example shipping logic
  const guestTax = guestSubtotal * 0.1; // Example 10% tax
  const guestTotal = guestSubtotal + guestShipping + guestTax;

  // Use summary values directly from API (no frontend calculations)
  const subtotal = user ? (cartSummary?.subtotal || 0) : guestSubtotal;
  const shipping = user ? (cartSummary?.shipping || 0) : guestShipping;
  const tax = user ? (cartSummary?.tax || 0) : guestTax;
  const total = user ? (cartSummary?.total || 0) : guestTotal;


  // Free shipping message (UI only, using API subtotal)
  const freeShippingThreshold = 100;
  const amountNeededForFreeShipping = Math.max(
    0,
    freeShippingThreshold - subtotal
  );

  // Show loading state
  if (isLoadingCart || (isLoadingProducts && !user)) {
    return (
      <div className="min-h-[70vh] bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#006CF9] mx-auto mb-4" />
          <p className="text-gray-600">Loading cart...</p>
        </div>
      </div>
    );
  }


  // Show error state
  if (isCartError) {
    return (
      <div className="min-h-[70vh] bg-gray-50">
        <div className="max-w-[1357px] w-[95%] mx-auto py-6">
          <div className="bg-white rounded-xl shadow-sm border border-red-200 p-6 text-center">
            <p className="text-red-600 mb-4">
              {getErrorMessage(cartError)}
            </p>
            <Link
              href="/shop/ppe"
              className="inline-block bg-[#006CF9] text-white px-6 py-3 rounded-lg hover:bg-[#0058cc] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] bg-gray-50">
      <div className="max-w-[1357px] w-[95%] mx-auto py-6">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Shopping Cart" },
            ]}
          />
        </div>

        {/* Page Title */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
          Shopping Cart
        </h1>

        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Section - Shopping Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 mb-4">Your cart is empty</p>
                  <Link
                    href="/shop/ppe"
                    className="inline-block bg-[#006CF9] text-white px-6 py-3 rounded-lg hover:bg-[#0058cc] transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div className="space-y-6">
                    {cartItems.map((item, index) => (
                      <div key={item.cartItemId}>
                        <CartItemRow 
                          item={item}
                          onQuantityChange={handleQuantityChange}
                          onRemove={handleRemoveItem}
                          isUpdating={isUpdating}
                          isRemoving={isRemoving}
                        />
                        {/* Separator */}
                        {index < cartItems.length - 1 && (
                          <div className="mt-6 border-t border-gray-100" />
                        )}
                      </div>
                    ))}
                  </div>

                </>
              )}
            </div>
          </div>

          {/* Right Section - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              {/* Summary Lines */}
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="text-gray-900 font-medium">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">Shipping</span>
                  <span className="text-gray-900 font-medium">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">Tax</span>
                  <span className="text-gray-900 font-medium">
                    ${tax.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Free Shipping Message */}
              {amountNeededForFreeShipping > 0 && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs sm:text-sm text-[#006CF9]">
                    Add ${amountNeededForFreeShipping.toFixed(2)} more for free
                    shipping!
                  </p>
                </div>
              )}

              {/* Divider */}
              <div className="border-t border-gray-200 my-4" />

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-gray-900">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link
                  href={user ? "/checkout" : "/login?redirect=/checkout"}
                  className="block w-full bg-[#006CF9] text-white font-semibold py-3 px-6 rounded-lg text-center hover:bg-[#0058cc] transition-colors"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/shop/ppe"
                  className="block w-full bg-white border border-[#006CF9] text-[#006CF9] font-semibold py-3 px-6 rounded-lg text-center hover:bg-blue-50 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
