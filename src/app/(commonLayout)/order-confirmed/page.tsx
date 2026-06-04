"use client";

import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CheckCircle2, Package, MapPin, Phone, Mail, Clock } from "lucide-react";

// Sample order data
const orderData = {
  orderNumber: "ORD-1768719593398-44B87C1",
  email: "seoconsultant@gmail.com",
  items: [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=200&h=200&fit=crop&q=80",
      name: "N95 Respirator Mask (Box of 20)",
      quantity: 2,
      price: 45.99,
    },
    {
      id: "2",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop&q=80",
      name: "Blood Glucose Monitoring System",
      quantity: 1,
      price: 49.99,
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=200&h=200&fit=crop&q=80",
      name: "AI-Powered ECG Monitor",
      quantity: 1,
      price: 299.99,
    },
  ],
  shippingAddress: {
    name: "MD Imtiaj",
    address: "Banasree, Dhaka",
    city: "Dhaka, tgfd 1290",
    phone: "01968454685",
  },
};

export default function OrderConfirmedPage() {
  const subtotal = orderData.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1357px] w-[95%] mx-auto py-6">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Shopping Cart", href: "/cart" },
              { label: "Checkout", href: "/checkout" },
              { label: "Order Confirmed" },
            ]}
          />
        </div>

        {/* Page Header Section */}
        <div className="text-center my-8 sm:mt-20 mt-10">
          <div className="flex justify-center mb-4">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 32C0 14.3269 14.3269 0 32 0C49.6731 0 64 14.3269 64 32C64 49.6731 49.6731 64 32 64C14.3269 64 0 49.6731 0 32Z" fill="#36B553" fill-opacity="0.2" />
              <path d="M48.3337 28.6666C49.0949 32.4021 48.5524 36.2857 46.7968 39.6696C45.0412 43.0536 42.1785 45.7334 38.6862 47.2622C35.1939 48.791 31.2831 49.0763 27.6059 48.0706C23.9287 47.0649 20.7074 44.829 18.4792 41.7357C16.251 38.6424 15.1506 34.8787 15.3615 31.0723C15.5724 27.2659 17.0818 23.6468 19.6381 20.8186C22.1944 17.9904 25.643 16.124 29.4088 15.5307C33.1746 14.9374 37.03 15.6531 40.332 17.5583" stroke="#36B553" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M27 30.3332L32 35.3332L48.6667 18.6665" stroke="#36B553" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h1>
          <p className="text-base sm:text-lg text-gray-700 mb-2">
            Thank you for your order. We&apos;ve sent a confirmation email to{" "}
            <span className="text-[#006CF9] font-semibold">
              {orderData.email}
            </span>
          </p>
          <p className="text-sm sm:text-base text-gray-600">
            Order Number: <span className="font-semibold text-gray-900">{orderData.orderNumber}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Order Items Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-6">
                <Package className="h-5 w-5 text-gray-600" />
                <h2 className="text-xl font-bold text-gray-900">Order Items</h2>
              </div>

              <div className="space-y-4">
                {orderData.items.map((item, index) => (
                  <div key={item.id}>
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-white shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain"
                          sizes="96px"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-gray-900 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-1">
                          Quantity: {item.quantity}
                        </p>
                        <p className="text-base font-bold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                    {/* Separator */}
                    {index < orderData.items.length - 1 && (
                      <div className="mt-4 border-t border-gray-200" />
                    )}
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end">
                <div className="text-right">
                  <span className="text-lg font-bold text-gray-900">
                    Total : ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Address Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-6">
                <MapPin className="h-5 w-5 text-gray-600" />
                <h2 className="text-xl font-bold text-gray-900">
                  Shipping Address
                </h2>
              </div>

              <div className="space-y-2">
                <p className="text-base font-semibold text-gray-900">
                  {orderData.shippingAddress.name}
                </p>
                <p className="text-sm text-gray-600">
                  {orderData.shippingAddress.address}
                </p>
                <p className="text-sm text-gray-600">
                  {orderData.shippingAddress.city}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <p className="text-sm text-gray-600">
                    {orderData.shippingAddress.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What's Next? Section */}
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4 sm:p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">What&apos;s Next?</h2>
          <div className="space-y-4">
            {/* Order confirmation email sent */}
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
              <p className="text-sm sm:text-base text-gray-700">
                Order confirmation email sent
              </p>
            </div>

            {/* Order being processed */}
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-gray-500 mt-0.5 shrink-0" />
              <p className="text-sm sm:text-base text-gray-700">
                Your order is being processed (1-2 business days)
              </p>
            </div>

            {/* Shipping notification */}
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-gray-500 mt-0.5 shrink-0" />
              <p className="text-sm sm:text-base text-gray-700">
                You&apos;ll receive a shipping notification once dispatched
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/orders"
            className="w-full sm:w-auto px-8 py-3 bg-[#006CF9] text-white font-semibold rounded-lg text-center hover:bg-[#0058cc] transition-colors"
          >
            Track Order
          </Link>
          <Link
            href="/shop/ppe"
            className="w-full sm:w-auto px-8 py-3 bg-white border-2 border-gray-300 text-gray-900 font-semibold rounded-lg text-center hover:bg-gray-50 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
