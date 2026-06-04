"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Truck, Loader2 } from "lucide-react";
import { useUpdateOrderStatusMutation } from "@/redux/api/orders/ordersApi";
import { toast } from "sonner";

interface Props {
  orderId: string;
  currentStatus: string;
}

const ShippingTrackingButton = ({ orderId, currentStatus }: Props) => {
  const [status, setStatus] = useState(currentStatus);
  const [updateOrderStatus, { isLoading }] = useUpdateOrderStatusMutation();

  const handleUpdate = async () => {
    try {
      await updateOrderStatus({ id: orderId, status }).unwrap();
      toast.success("Order status updated successfully");
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      toast.error(err?.data?.message || "Failed to update order status");
    }
  };

  return (
    <div>
      <Card className="border-zinc-200 bg-zinc-50/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Truck className="h-5 w-5 text-zinc-600" />
            <h3 className="font-semibold text-zinc-900">
              Shipping Tracking Update
            </h3>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="h-11 bg-white border-zinc-200 min-w-50">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="PROCESSING">Processing</SelectItem>
                <SelectItem value="SHIPPED">Shipped</SelectItem>
                <SelectItem value="DELIVERED">Delivered</SelectItem>
                <SelectItem value="CANCELED">Canceled</SelectItem>
              </SelectContent>
            </Select>
            <button
              onClick={handleUpdate}
              disabled={isLoading || status === currentStatus}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-nowrap text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 min-w-[160px]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Tracking"
              )}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShippingTrackingButton;
