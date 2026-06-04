"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface CheckoutSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderData: {
    orderId: string;
    ordersNumber: string;
    summary: {
      subtotal: number;
      discount: number;
      tax: number;
      shipping: number;
      total: number;
    };
    items: Array<{
      productId: string;
      name: string;
      image: string;
      quantity: number;
      unitPrice: number;
      itemTotal: number;
    }>;
    address: {
      fullName: string;
      email: string;
      phone: string;
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
  };
}

export function CheckoutSuccessModal({
  isOpen,
  onClose,
  orderData,
}: CheckoutSuccessModalProps) {
  const router = useRouter();

  const handleViewOrders = () => {
    onClose();
    router.push("/orders");
  };

  const handleContinueShopping = () => {
    onClose();
    router.push("/shop/ppe");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <DialogTitle className="text-2xl font-bold text-center text-gray-900">
            Order Placed Successfully!
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Order Number */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Order Number</p>
            <p className="text-lg font-bold text-[#006CF9]">{orderData.ordersNumber}</p>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Order Items</h3>
            <div className="space-y-3">
              {orderData.items.map((item) => (
                <div key={item.productId} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={item.image || "/placeholder-product.png"}
                      alt={item.name}
                      fill
                      className="object-contain"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gray-600 mb-1">
                      Qty: {item.quantity} × ${item.unitPrice.toFixed(2)}
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      ${item.itemTotal.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Payment Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Subtotal</span>
                <span className="text-gray-900 font-medium">
                  ${orderData.summary.subtotal.toFixed(2)}
                </span>
              </div>
              {orderData.summary.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">Discount</span>
                  <span className="text-green-600 font-medium">
                    -${orderData.summary.discount.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Tax</span>
                <span className="text-gray-900 font-medium">
                  ${orderData.summary.tax.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Shipping</span>
                <span className="text-green-600 font-medium">
                  {orderData.summary.shipping === 0 ? "FREE" : `$${orderData.summary.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-[#006CF9]">
                    ${orderData.summary.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Shipping Address</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-900 font-medium mb-1">
                {orderData.address.fullName}
              </p>
              <p className="text-sm text-gray-600 mb-1">{orderData.address.email}</p>
              <p className="text-sm text-gray-600 mb-1">{orderData.address.phone}</p>
              <p className="text-sm text-gray-600">
                {orderData.address.street}, {orderData.address.city}, {orderData.address.state}{" "}
                {orderData.address.zipCode}, {orderData.address.country}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleViewOrders}
              className="flex-1 bg-[#006CF9] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#0058cc] transition-colors"
            >
              View My Orders
            </button>
            <button
              onClick={handleContinueShopping}
              className="flex-1 bg-white border border-[#006CF9] text-[#006CF9] font-semibold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
