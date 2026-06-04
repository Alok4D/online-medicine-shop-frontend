"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Search, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useGetOrdersQuery } from "@/redux/api/orders/ordersApi";
import type { OrderResponse } from "@/redux/api/orders/ordersApi";

const OrderTable = () => {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to first page on search
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Build query params
  const queryParams = useMemo(() => {
    const params: {
      page: number;
      limit: number;
      status?: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED";
      search?: string;
      paymentStatus?: string;
    } = {
      page,
      limit,
    };

    if (statusFilter && statusFilter !== "All Status") {
      params.status = statusFilter.toUpperCase() as "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED";
    }
    if (debouncedSearch) {
      params.search = debouncedSearch;
    }
    if (paymentStatusFilter && paymentStatusFilter !== "All Payment") {
      params.paymentStatus = paymentStatusFilter;
    }

    return params;
  }, [page, limit, statusFilter, debouncedSearch, paymentStatusFilter]);

  const { data, isLoading, error, isFetching } = useGetOrdersQuery(queryParams);

  // Transform API response to match component needs
  const orders: Array<{
    id: string;
    customerName: string;
    date: string;
    paymentStatus: string;
    orderStatus: string;
    total: number;
    originalId: string;
  }> = useMemo(() => {
    if (!data?.data) return [];

    return data.data.map((order: OrderResponse) => ({
      id: order.ordersNumber || order.id,
      customerName: order.address?.fullName || "N/A",
      date: new Date(order.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }),
      paymentStatus: "Paid", // API doesn't provide payment status, defaulting to Paid
      orderStatus: order.status.charAt(0) + order.status.slice(1).toLowerCase(),
      total: order.total,
      originalId: order.id,
    }));
  }, [data]);

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    setPage(1);
  };

  const handlePaymentStatusChange = (value: string) => {
    setPaymentStatusFilter(value);
    setPage(1);
  };

  const getStatusVariant = (status: string) => {
    const normalizedStatus = status.toLowerCase();
    if (normalizedStatus === "delivered") return "success";
    if (normalizedStatus === "processing") return "purple";
    if (normalizedStatus === "shipped") return "info";
    return "warning";
  };

  const getPaymentVariant = (status: string) => {
    const normalizedStatus = status.toLowerCase();
    if (normalizedStatus === "paid") return "success";
    return "warning";
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search orders id, customers name..."
            className="pl-10 h-11 bg-white border-zinc-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select
            className="h-11 border border-zinc-200 bg-white min-w-[140px] rounded-md px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            value={paymentStatusFilter}
            onChange={(e) => handlePaymentStatusChange(e.target.value)}
          >
            <option value="">All Payment</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
          <select
            className="h-11 border border-zinc-200 bg-white min-w-[140px] rounded-md px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            value={statusFilter}
            onChange={(e) => handleStatusChange(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border overflow-hidden">
        {isLoading || isFetching ? (
          <div className="p-8 text-center text-zinc-500">
            Loading orders...
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-500">
            Error loading orders. Please try again.
          </div>
        ) : orders.length === 0 ? (
          <div className="p-8 text-center text-zinc-500">
            No orders found.
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow className="bg-zinc-50/50 hover:bg-zinc-50/50">
                  <TableHead className="font-semibold uppercase text-[12px]">
                    Order ID
                  </TableHead>
                  <TableHead className="font-semibold uppercase text-[12px]">
                    Customer
                  </TableHead>
                  <TableHead className="font-semibold uppercase text-[12px]">
                    Date
                  </TableHead>
                  <TableHead className="font-semibold uppercase text-[12px]">
                    Payment
                  </TableHead>
                  <TableHead className="font-semibold uppercase text-[12px]">
                    Status
                  </TableHead>
                  <TableHead className="font-semibold uppercase text-[12px]">
                    Total
                  </TableHead>
                  <TableHead className="font-semibold uppercase text-[12px]">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-zinc-50/30">
                    <TableCell className="font-medium text-zinc-900">
                      {order.id}
                    </TableCell>
                    <TableCell className="text-zinc-600">
                      {order.customerName}
                    </TableCell>
                    <TableCell className="text-zinc-600">
                      {order.date}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={getPaymentVariant(order.paymentStatus)}
                        className="font-medium rounded-full px-4 py-1"
                      >
                        {order.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={getStatusVariant(order.orderStatus)}
                        className="font-medium rounded-full px-4 py-1"
                      >
                        {order.orderStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold text-zinc-900">
                      ${order.total.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <button
                        onClick={() =>
                          router.push(
                            `/dashboard/orders/${order.originalId || order.id}`
                          )
                        }
                        className="p-1 hover:bg-zinc-100 rounded-full transition-colors"
                      >
                        <Eye className="h-4 w-4 text-blue-500" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Pagination */}
            {data?.data && data.data.length > 0 && (
              <div className="flex items-center justify-between p-4 border-t">
                <div className="text-sm text-zinc-600">
                  Page {page} • Showing {orders.length} orders
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1 || isLoading || isFetching}
                    className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setPage((p) => p + 1)}
                    disabled={
                      isLoading ||
                      isFetching ||
                      !data?.data ||
                      data.data.length < limit
                    }
                    className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default OrderTable;
