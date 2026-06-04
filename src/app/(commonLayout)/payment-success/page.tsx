"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useConfirmOrderMutation } from "@/redux/api/orders/ordersApi";
import { CheckCircle2, XCircle, Loader2, Package, ArrowRight, Home, CreditCard, ShieldCheck, Mail, Calendar, Loader } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const PaymentSuccessContent = () => {

    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get("token");
    const payerId = searchParams.get("PayerID");
    const [confirmOrder, { isLoading, isSuccess, isError, data }] = useConfirmOrderMutation();
    const [hasConfirmed, setHasConfirmed] = useState(false);

    useEffect(() => {
         const abortController = new AbortController();
        if (token && !hasConfirmed) {
            setHasConfirmed(true);
            confirmOrder({ paymentId: token })
                .unwrap()
                .then(() => {
                    toast.success("Payment confirmed successfully!");
                })
                .catch((err) => {
                    console.error("Confirmation error:", err);
                    toast.error("Failed to confirm payment.");
                });
        }
        return () => {
            abortController.abort();
        };
    }, [token, confirmOrder, hasConfirmed]);

    if (!token) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center p-4">
                <div className="text-center max-w-md bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <XCircle className="w-10 h-10 text-red-500" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Invalid Access</h1>
                    <p className="text-gray-500 mb-8">We couldn&lsquo;t find a valid payment token. If you think this is an error, please contact support.</p>
                    <Link href="/" className="flex items-center justify-center gap-2 w-full bg-gray-900 text-white font-bold py-4 px-6 rounded-2xl hover:bg-gray-800 transition-all">
                        <Home className="w-5 h-5" />
                        Go to Homepage
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50 py-12 px-4">
            <div className="max-w-6xl mx-auto mb-8">
                <Breadcrumb
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Checkout", href: "/checkout" },
                        { label: "Order Success" },
                    ]}
                />
            </div>

            <div className="max-w-6xl mx-auto">
                {isLoading ? (
                    <div className="bg-white rounded-2xl p-20 shadow-sm border border-gray-100 text-center">
                        <div className="relative w-24 h-24 mx-auto mb-8">
                            <div className="absolute inset-0 rounded-full border-4 border-blue-50"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-[#006CF9] border-t-transparent animate-spin"></div>
                            <Loader className="absolute inset-0 m-auto w-8 h-8 text-[#006CF9] animate-pulse" />
                        </div>
                        <h1 className="text-3xl font-black text-gray-900 mb-3">Verifying Your Payment</h1>
                        <p className="text-gray-500 font-medium text-lg">Please wait while we confirm your transaction with PayPal.</p>
                        <p className="text-sm text-gray-400 mt-4">Do not refresh or close this window.</p>
                    </div>
                ) : isSuccess ? (
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                        {/* Main Success Content */}
                        <div className="lg:col-span-3 space-y-6">
                            <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 overflow-hidden relative">
                                <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                                    <CheckCircle2 size={200} />
                                </div>
                                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-8 shadow-lg shadow-green-100">
                                    <CheckCircle2 className="w-10 h-10 text-white" />
                                </div>
                                <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight">Your payment was <br /><span className="text-green-500">Successful!</span></h1>
                                <p className="text-gray-500 text-lg font-medium max-w-lg mb-8">
                                    Thank you for your order. We&apos;ve sent a detailed confirmation email to your registered address.
                                </p>

                                <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                            <Package className="w-6 h-6 text-[#006CF9]" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-blue-400 font-bold uppercase tracking-widest">Order Status</p>
                                            <p className="text-lg font-bold text-gray-900">{data?.data?.orderStatus}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-blue-600 font-medium">
                                        <ShieldCheck className="w-5 h-5" />
                                        <span>Order is now in processing queue</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order & Payment Summary Column */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gray-900 rounded-2xl p-8 shadow-sm text-white overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                                <h3 className="text-lg font-bold mb-8 opacity-60 uppercase tracking-widest">Transaction Info</h3>

                                <div className="space-y-6">
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
                                        <p className="text-sm font-bold truncate text-gray-200">#{data?.data?.orderId}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Payment ID</p>
                                        <p className="text-sm font-bold truncate text-gray-200">{data?.data?.payment?.paymentId}</p>
                                    </div>
                                    <div className="border-t border-white/10 pt-6">
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-gray-400 text-sm">Amount Paid</span>
                                            <span className="text-3xl font-black">${data?.data?.payment?.amount?.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between items-center px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                                            <span className="text-gray-400 text-xs">Method</span>
                                            <div className="flex items-center gap-2">
                                                <CreditCard size={14} className="text-[#006CF9]" />
                                                <span className="font-bold text-xs uppercase tracking-wider">{data?.data?.payment?.method}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pt-4 flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                                            <ShieldCheck className="w-5 h-5 text-green-500" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Status</p>
                                            <p className="text-xs font-black text-green-500 uppercase tracking-widest leading-none">Verified</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <Link href="/orders" className="flex items-center justify-center gap-3 bg-[#006CF9] text-white font-bold py-5 px-6 rounded-xl hover:bg-[#0058cc] transition-all shadow-lg shadow-blue-200 group">
                                    Track Your Order
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl p-16 shadow-sm border border-gray-100 text-center">
                        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-red-100">
                            <XCircle className="w-12 h-12 text-red-500" />
                        </div>
                        <h1 className="text-3xl font-black text-gray-900 mb-3">Verification Failed</h1>
                        <p className="text-gray-500 font-medium mb-10 max-w-sm mx-auto">
                            We couldn&apos;t verify your payment with the provided token. Your money is safe with PayPal. Please contact support with your transaction ID.
                        </p>
                        <div className="max-w-xs mx-auto space-y-3">
                            <button
                                onClick={() => window.location.reload()}
                                className="w-full bg-gray-900 text-white font-bold py-4 px-6 rounded-2xl hover:bg-gray-800 transition-all"
                            >
                                Retry Verification
                            </button>
                            <Link href="/" className="block text-sm text-gray-400 font-bold hover:text-gray-600 transition-colors py-2">
                                Go to Homepage
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default function PaymentSuccessPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader className="w-12 h-12 animate-spin text-[#006CF9] mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">Loading checkout data...</p>
                </div>
            </div>
        }>
            <PaymentSuccessContent />
        </Suspense>
    );
}
