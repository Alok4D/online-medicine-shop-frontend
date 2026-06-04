"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Search, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  useGetMyOrdersQuery,
  OrderResponse,
} from "@/redux/api/orders/ordersApi";

// Order Card Component
interface OrderCardProps {
  order: OrderResponse;
}

function OrderCard({ order }: OrderCardProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "PROCESSING":
        return {
          label: "Processing",
          bgColor: "bg-orange-100",
          textColor: "text-orange-700",
        };
      case "SHIPPED":
        return {
          label: "Shipped",
          bgColor: "bg-blue-100",
          textColor: "text-blue-700",
        };
      case "DELIVERED":
        return {
          label: "Delivered",
          bgColor: "bg-green-100",
          textColor: "text-green-700",
        };
      case "PENDING":
        return {
          label: "Pending",
          bgColor: "bg-yellow-100",
          textColor: "text-yellow-700",
        };
      case "CANCELED":
        return {
          label: "Canceled",
          bgColor: "bg-red-100",
          textColor: "text-red-700",
        };
      default:
        return {
          label: status,
          bgColor: "bg-gray-100",
          textColor: "text-gray-700",
        };
    }
  };

  const statusConfig = getStatusConfig(order.status);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 transition-all hover:shadow-md">
      {/* Order Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4 border-b border-gray-100 pb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-base sm:text-lg font-bold text-gray-900">
              Order #{order.ordersNumber}
            </h3>
            <span
              className={cn(
                "px-3 py-1 rounded-full text-xs sm:text-sm font-medium",
                statusConfig.bgColor,
                statusConfig.textColor,
              )}
            >
              {statusConfig.label}
            </span>
          </div>
          <p className="text-sm text-gray-500">
            Placed on{" "}
            {new Date(order.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-base sm:text-lg font-bold text-gray-900">
            ${order.total.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500">{order.items.length} items</p>
        </div>
      </div>

      {/* Order Items */}
      <div className="flex flex-wrap justify-between gap-3 mb-4">
        {order?.items?.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 w-full sm:w-auto p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-white border border-gray-200 shrink-0">
              <Image
                src={item.product?.images || "/placeholder.png"}
                alt={item.product?.name || "Product"}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">
                {item.product?.name}
              </p>
              <p className="text-xs text-gray-500">
                Qty: {item.quantity} × ${item.price}
              </p>
            </div>
            {order.status === "DELIVERED" && (
              <Link
                href={`/shop/ppe/${item.product?.id}`}
                className="shrink-0 text-xs font-semibold text-[#006CF9] hover:bg-[#006CF9]/10 border border-[#006CF9]/20 px-3 py-1.5 rounded-lg transition-all"
              >
                Add Review
              </Link>
            )}
          </div>
        ))}
      </div>

      {/* Shipping & Progress Bar Container */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="w-full sm:w-auto">
            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider font-semibold">
              Shipping Address
            </p>
            <p className="text-sm text-gray-700 font-medium">
              {order.address?.fullName}
            </p>
            <p className="text-sm text-gray-600">
              {order.address?.city}, {order.address?.country}
            </p>
          </div>

          <div className="w-full sm:w-1/2 flex flex-col justify-end">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Processing</span>
              <span>Shipped</span>
              <span>Delivered</span>
            </div>
            <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={cn(
                  "absolute top-0 left-0 h-full bg-green-500 transition-all duration-500 ease-out",
                  order.status === "PENDING" && "w-[5%]",
                  order.status === "PROCESSING" && "w-[33%]",
                  order.status === "SHIPPED" && "w-[66%]",
                  order.status === "DELIVERED" && "w-full",
                  order.status === "CANCELED" && "w-0 bg-red-500",
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: ordersData, isLoading } = useGetMyOrdersQuery();

  const orders = ordersData?.data || [];

  const filteredOrders = orders.filter((order) =>
    order.ordersNumber.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50/50 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "My Account", href: "/my-account" },
              { label: "Order History" },
            ]}
          />
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Order History</h1>
            <p className="text-gray-500 mt-2">
              Track and manage your recent orders
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by order number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#006CF9]/20 focus:border-[#006CF9] transition-all text-gray-900 placeholder:text-gray-400 shadow-sm"
            />
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-10 w-10 text-[#006CF9] animate-spin mb-4" />
              <p className="text-gray-500">Loading your orders...</p>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No orders found
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                {searchQuery
                  ? `We couldn't find any orders matching "${searchQuery}"`
                  : "You haven't placed any orders yet. Start shopping to see your orders here."}
              </p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
