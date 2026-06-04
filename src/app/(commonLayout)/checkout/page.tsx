"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Lock, Loader2 } from "lucide-react";
import { useGetCartQuery } from "@/redux/api/cart/cartApi";
import {
  useCheckoutCartMutation,
} from "@/redux/api/orders/ordersApi";
import { CheckoutSuccessModal } from "@/components/checkout/CheckoutSuccessModal";
import { toast } from "sonner";
import { getErrorMessage } from "@/hooks/getErrorMessage";

type OrderData = {
  orderId: string;
  ordersNumber: string;
  status: string;
  summary: {
    subtotal: number;
    discount: number;
    tax: number;
    shipping: number;
    total: number;
  };
  items: {
    productId: string;
    name: string;
    image: string;
    quantity: number;
    unitPrice: number;
    itemTotal: number;
  }[];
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

const CheckoutForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Fetch cart
  const { data: cartResponse, isLoading: isLoadingCart } = useGetCartQuery();
  const [checkoutCart, { isLoading: isCheckingOut }] =
    useCheckoutCartMutation();

  const cartItems = cartResponse?.data?.items || [];

  // Check if redirected back from payment
  useEffect(() => {
    const paymentSuccess = searchParams.get("payment_success");
    if (paymentSuccess === "true") {
      toast.success("Payment completed successfully!");
    }
  }, [searchParams]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    country: "USA",
  });

  const [paymentMethod, setPaymentMethod] = useState<"paypal" | "stripe">("paypal");
  const [couponCode, setCouponCode] = useState("");
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) errors.phone = "Phone is required";
    if (!formData.streetAddress.trim())
      errors.streetAddress = "Street address is required";
    if (!formData.city.trim()) errors.city = "City is required";
    if (!formData.state.trim()) errors.state = "State is required";
    if (!formData.zipCode.trim()) errors.zipCode = "ZIP code is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      toast.error("Please fill in all required fields correctly");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      // Step 1: Create order and get approveLink
      const checkoutData = {
        address: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          street: formData.streetAddress,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        },
        paymentMethod,
        ...(couponCode.trim() && { couponCode: couponCode.trim() }),
      };

      const checkoutResponse = await checkoutCart(checkoutData).unwrap();
      const { payment } = checkoutResponse.data;

      if (payment && payment.approveLink) {
        toast.info(`Redirecting to ${paymentMethod === 'paypal' ? 'PayPal' : 'Stripe'}...`);
        // Redirect to PayPal
        window.location.href = payment.approveLink;
      } else {
        throw new Error("Failed to get payment link from server");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error(
        getErrorMessage(error) || "Failed to process order. Please try again.",
      );
    }
  };

  const cartSummary = cartResponse?.data?.summary;
  const subtotal = cartSummary?.subtotal ?? cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = cartSummary?.shipping ?? 0;
  const tax = cartSummary?.tax ?? 0;
  const total = cartSummary?.total ?? (subtotal + shipping + tax);

  if (isLoadingCart) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-[#006CF9]" />
          <p className="text-gray-600 font-medium animate-pulse">Loading your cart...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven&lsquo;t added anything to your cart yet.</p>
          <button
            onClick={() => router.push("/")}
            className="w-full bg-[#006CF9] text-white font-semibold py-3 px-6 rounded-xl hover:bg-[#0058cc] transition-all"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl w-[95%] mx-auto py-6">
          {/* Breadcrumb Navigation */}
          <div className="mb-6">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Shopping Cart", href: "/cart" },
                { label: "Checkout" },
              ]}
            />
          </div>

          {/* Page Title */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Checkout
          </h1>

          {/* Main Content - Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Information */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Shipping Information
                </h2>
                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Full Name *"
                      className={`w-full px-4 py-3 border rounded-lg outline-none focus:ring-1 focus:ring-[#006CF9] focus:border-[#006CF9] text-gray-900 placeholder:text-gray-400 ${formErrors.fullName
                        ? "border-red-500"
                        : "border-gray-300"
                        }`}
                    />
                    {formErrors.fullName && (
                      <p className="text-red-500 text-xs mt-1">
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email *"
                        className={`w-full px-4 py-3 border rounded-lg outline-none focus:ring-1 focus:ring-[#006CF9] focus:border-[#006CF9] text-gray-900 placeholder:text-gray-400 ${formErrors.email
                          ? "border-red-500"
                          : "border-gray-300"
                          }`}
                      />
                      {formErrors.email && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Phone *"
                        className={`w-full px-4 py-3 border rounded-lg outline-none focus:ring-1 focus:ring-[#006CF9] focus:border-[#006CF9] text-gray-900 placeholder:text-gray-400 ${formErrors.phone
                          ? "border-red-500"
                          : "border-gray-300"
                          }`}
                      />
                      {formErrors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Street Address */}
                  <div>
                    <input
                      type="text"
                      name="streetAddress"
                      value={formData.streetAddress}
                      onChange={handleInputChange}
                      placeholder="Street Address *"
                      className={`w-full px-4 py-3 border rounded-lg outline-none focus:ring-1 focus:ring-[#006CF9] focus:border-[#006CF9] text-gray-900 placeholder:text-gray-400 ${formErrors.streetAddress
                        ? "border-red-500"
                        : "border-gray-300"
                        }`}
                    />
                    {formErrors.streetAddress && (
                      <p className="text-red-500 text-xs mt-1">
                        {formErrors.streetAddress}
                      </p>
                    )}
                  </div>

                  {/* City and State */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="City *"
                        className={`w-full px-4 py-3 border rounded-lg outline-none focus:ring-1 focus:ring-[#006CF9] focus:border-[#006CF9] text-gray-900 placeholder:text-gray-400 ${formErrors.city ? "border-red-500" : "border-gray-300"
                          }`}
                      />
                      {formErrors.city && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.city}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        placeholder="State *"
                        className={`w-full px-4 py-3 border rounded-lg outline-none focus:ring-1 focus:ring-[#006CF9] focus:border-[#006CF9] text-gray-900 placeholder:text-gray-400 ${formErrors.state
                          ? "border-red-500"
                          : "border-gray-300"
                          }`}
                      />
                      {formErrors.state && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.state}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* ZIP Code */}
                  <div>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="ZIP Code *"
                      className={`w-full px-4 py-3 border rounded-lg outline-none focus:ring-1 focus:ring-[#006CF9] focus:border-[#006CF9] text-gray-900 placeholder:text-gray-400 ${formErrors.zipCode
                        ? "border-red-500"
                        : "border-gray-300"
                        }`}
                    />
                    {formErrors.zipCode && (
                      <p className="text-red-500 text-xs mt-1">
                        {formErrors.zipCode}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M16.6641 4.16641H3.33073C2.41025 4.16641 1.66406 4.9126 1.66406 5.83307V14.1664C1.66406 15.0869 2.41025 15.8331 3.33073 15.8331H16.6641C17.5845 15.8331 18.3307 15.0869 18.3307 14.1664V5.83307C18.3307 4.91261 17.5845 4.16641 16.6641 4.16641Z"
                      stroke="#202020"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1.66406 8.33441H18.3307"
                      stroke="#202020"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h2 className="text-xl font-bold text-gray-900">
                    Payment Method
                  </h2>
                </div>

                {/* Secure Payment Banner */}
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Lock className="h-5 w-5 text-[#006CF9] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-[#006CF9] mb-1">
                        {paymentMethod === 'paypal' ? 'PayPal' : 'Stripe'} Secure Checkout
                      </p>
                      <p className="text-xs text-[#006CF9] leading-relaxed">
                        You will be redirected to {paymentMethod === 'paypal' ? 'PayPal' : 'Stripe'}&apos;s secure portal to complete your transaction.
                      </p>
                    </div>
                  </div>
                </div>

                <div 
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-4 border-2 rounded-xl flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'paypal' ? 'border-[#006CF9] bg-blue-50/50' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center p-2">
                      <Image
                        src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                        alt="PayPal"
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">PayPal</p>
                      <p className="text-xs text-gray-500">Pay via PayPal account or Card</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'paypal' ? 'border-[#006CF9]' : 'border-gray-300'}`}>
                    {paymentMethod === 'paypal' && <div className="w-2.5 h-2.5 rounded-full bg-[#006CF9]" />}
                  </div>
                </div>

                {/* stripe */}
                <div 
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-4 border-2 rounded-xl flex items-center justify-between cursor-pointer mt-4 transition-all ${paymentMethod === 'stripe' ? 'border-[#006CF9] bg-blue-50/50' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center p-2">
                      <Image
                        src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg"
                        alt="Stripe"
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Stripe</p>
                      <p className="text-xs text-gray-500">Pay via Debit/Credit Card</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'stripe' ? 'border-[#006CF9]' : 'border-gray-300'}`}>
                    {paymentMethod === 'stripe' && <div className="w-2.5 h-2.5 rounded-full bg-[#006CF9]" />}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 sticky top-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>

                {/* Product Details */}
                <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {cartItems.map((item) => (
                    <div key={item.productId} className="flex gap-3">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                        <Image
                          src={item.image || "/placeholder-product.png"}
                          alt={item.name}
                          fill
                          className="object-contain p-1"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-gray-900 truncate mb-0.5">
                          {item.name}
                        </h3>
                        <p className="text-xs text-gray-500 mb-1">
                          Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-bold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6 pt-4 border-t border-gray-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900 font-medium">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    {shipping === 0 ? (
                      <span className="text-green-600 font-bold uppercase tracking-wider text-[10px] bg-green-50 px-2 py-0.5 rounded-full">FREE</span>
                    ) : (
                      <span className="text-gray-900 font-medium">
                        ${shipping.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span className="text-gray-900 font-medium">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Coupon Code */}
                <div className="mb-6">
                  <div className="relative">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) =>
                        setCouponCode(e.target.value.toUpperCase())
                      }
                      placeholder="Coupon Code"
                      className="w-full pl-4 pr-20 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#006CF9] text-sm text-gray-900 transition-all font-medium"
                    />
                    <button className="absolute right-2 top-2 px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-colors">
                      APPLY
                    </button>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-100 my-6" />

                {/* Total */}
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <span className="block text-xs text-gray-500 font-bold uppercase tracking-widest">Total Amount</span>
                    <span className="text-2xl font-black text-gray-900">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Place Order Button */}
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isCheckingOut}
                  className="group relative w-full bg-[#006CF9] text-white font-bold py-4 px-6 rounded-2xl hover:bg-[#0058cc] transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-blue-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 overflow-hidden"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  {isCheckingOut ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>Continue to {paymentMethod === 'paypal' ? 'PayPal' : 'Stripe'}</span>
                      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>

                {/* Terms and Conditions */}
                <p className="text-[10px] text-gray-400 text-center mt-6 leading-relaxed">
                  By completing this order, you agree to our <br />
                  <span className="underline cursor-pointer hover:text-gray-600">Terms of Service</span> and <span className="underline cursor-pointer hover:text-gray-600">Privacy Policy</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {orderData && (
        <CheckoutSuccessModal
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
          orderData={orderData}
        />
      )}

      <style jsx global>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d1d1;
          border-radius: 10px;
        }
      `}</style>
    </>
  );
};

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      }
    >
      <CheckoutForm />
    </Suspense>
  );
}
