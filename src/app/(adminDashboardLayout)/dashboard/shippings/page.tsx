/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import {
  Truck,
  Edit,
  Trash2,
  Plus,
  DollarSign,
  Info,
} from "lucide-react";
import {
  useGetShippingsQuery,
  useCreateShippingMutation,
  useUpdateShippingMutation,
  useDeleteShippingMutation
} from "@/redux/api/shippingApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { IShipping, ICreateShippingPayload } from "@/types/global";

const ShippingPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<ICreateShippingPayload>({
    minPrice: 0,
    maxPrice: 0,
    shippingCharge: 0,
  });

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [shippingToDelete, setShippingToDelete] = useState<string | null>(null);
  const [editingShipping, setEditingShipping] = useState<IShipping | null>(null);
  const [editFormData, setEditFormData] = useState<ICreateShippingPayload>({
    minPrice: 0,
    maxPrice: 0,
    shippingCharge: 0,
  });

  const { data: shippingsData, isLoading } = useGetShippingsQuery();
  const [createShipping, { isLoading: isCreating }] = useCreateShippingMutation();
  const [updateShipping, { isLoading: isUpdating }] = useUpdateShippingMutation();
  const [deleteShipping, { isLoading: isDeleting }] = useDeleteShippingMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.minPrice < 0 || formData.maxPrice <= formData.minPrice || formData.shippingCharge < 0) {
        toast.error("Invalid range or charge. Max price must be greater than min price.");
        return;
      }

      await createShipping(formData).unwrap();
      toast.success("Shipping rule created successfully");
      setShowForm(false);
      setFormData({ minPrice: 0, maxPrice: 0, shippingCharge: 0 });
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to create shipping rule");
    }
  };

  const handleEditClick = (shipping: IShipping) => {
    setEditingShipping(shipping);
    setEditFormData({
      minPrice: shipping.minPrice,
      maxPrice: shipping.maxPrice,
      shippingCharge: shipping.shippingCharge,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingShipping) return;
    try {
      if (editFormData.minPrice < 0 || editFormData.maxPrice <= editFormData.minPrice || editFormData.shippingCharge < 0) {
        toast.error("Invalid range or charge. Max price must be greater than min price.");
        return;
      }

      await updateShipping({
        id: editingShipping.id,
        data: editFormData
      }).unwrap();

      toast.success("Shipping rule updated successfully");
      setIsEditModalOpen(false);
      setEditingShipping(null);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update shipping rule");
    }
  };

  const handleDeleteClick = (id: string) => {
    setShippingToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!shippingToDelete) return;
    try {
      await deleteShipping(shippingToDelete).unwrap();
      toast.success("Shipping rule deleted successfully");
      setIsDeleteModalOpen(false);
      setShippingToDelete(null);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to delete shipping rule");
    }
  };

  const handleStatusToggle = async (shipping: IShipping) => {
    try {
        await updateShipping({
            id: shipping.id,
            data: { 
                minPrice: shipping.minPrice,
                maxPrice: shipping.maxPrice,
                shippingCharge: shipping.shippingCharge,
                isActive: !shipping.isActive 
            }
        }).unwrap();
        toast.success(`Shipping rule ${shipping.isActive ? 'deactivated' : 'activated'} successfully`);
    } catch (err: any) {
        toast.error(err?.data?.message || "Failed to update status");
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-8 w-48 bg-gray-200 animate-pulse rounded"></div>
          <div className="h-10 w-32 bg-gray-200 animate-pulse rounded"></div>
        </div>
        <Card className="border-none shadow-sm">
          <CardContent className="p-6 space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-16 bg-gray-100 animate-pulse rounded"></div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-[#F9FAFB] min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[#111827]">Shipping Rules</h1>
            <p className="text-sm text-[#6B7280]">Manage shipping charges based on order price ranges</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className={`${showForm ? 'bg-[#F3F4F6] text-[#374151] hover:bg-gray-200' : 'bg-[#007AFF] text-white hover:bg-blue-600'} transition-all px-6`}
        >
          {showForm ? (
            "Hide Form"
          ) : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              Create Rule
            </>
          )}
        </Button>
      </div>

      {/* Form Section */}
      {showForm && (
        <Card className="border border-gray-200 shadow-sm rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <CardHeader className="bg-white border-b border-gray-100 px-8 py-6">
            <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#007AFF]" />
                <CardTitle className="text-xl font-semibold text-[#111827]">New Shipping rule</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Min Price ($)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        name="minPrice"
                        type="number"
                        value={formData.minPrice}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="h-12 pl-10 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Max Price ($)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        name="maxPrice"
                        type="number"
                        value={formData.maxPrice}
                        onChange={handleInputChange}
                        placeholder="1000"
                        className="h-12 pl-10 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Shipping Charge ($)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        name="shippingCharge"
                        type="number"
                        value={formData.shippingCharge}
                        onChange={handleInputChange}
                        placeholder="50"
                        className="h-12 pl-10 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isCreating}
                  className="bg-[#007AFF] hover:bg-blue-600 text-white px-8 h-12 rounded-lg font-medium"
                >
                  {isCreating ? "Creating..." : "Save rule"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="px-8 h-12 border-gray-300 rounded-lg text-[#374151]"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Table Section */}
      <Card className="border border-gray-200 shadow-sm rounded-xl overflow-hidden bg-white">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-[#F9FAFB]">
              <TableRow className="border-b border-gray-200">
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider">Price Range</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider text-center">Shipping Charge</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider text-center">Status</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shippingsData?.data?.map((shipping) => (
                <TableRow key={shipping.id} className="border-b border-gray-100 hover:bg-[#F9FAFB] transition-colors">
                  <TableCell className="py-5 px-6">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-50 p-2 rounded-lg text-[#007AFF]">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-[#111827]">${shipping.minPrice} - ${shipping.maxPrice}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-5 px-6 text-center">
                    <span className="inline-flex items-center px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-bold border border-green-100">
                      ${shipping.shippingCharge}
                    </span>
                  </TableCell>
                  <TableCell className="py-5 px-6 text-center">
                    <button
                        onClick={() => handleStatusToggle(shipping)}
                        className="focus:outline-none"
                    >
                        <Badge className={`${shipping.isActive
                            ? 'bg-[#ECFDF5] text-[#059669] border-[#10B981]'
                            : 'bg-[#FEF2F2] text-[#DC2626] border-[#FCA5A5]'
                        } px-3 py-1 rounded-full font-medium border text-xs cursor-pointer hover:opacity-80 transition-all`}>
                        {shipping.isActive ? "Active" : "Inactive"}
                        </Badge>
                    </button>
                  </TableCell>
                  <TableCell className="py-5 px-6 text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-[#007AFF] hover:bg-blue-50 rounded-lg h-10 w-10 transition-colors"
                        onClick={() => handleEditClick(shipping)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-[#EF4444] hover:bg-red-50 rounded-lg h-10 w-10 transition-colors"
                        onClick={() => handleDeleteClick(shipping.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {(!shippingsData?.data || shippingsData.data.length === 0) && (
                <TableRow>
                  <TableCell colSpan={4} className="py-20 text-center">
                    <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="bg-gray-100 p-4 rounded-full">
                            <Truck className="w-10 h-10 text-gray-400" />
                        </div>
                        <p className="text-gray-500 font-medium italic">No shipping rules found. Create your first rule!</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl rounded-2xl">
          <DialogHeader className="bg-white border-b border-gray-100 px-8 py-6">
            <DialogTitle className="text-xl font-bold text-[#111827]">Edit Shipping rule</DialogTitle>
          </DialogHeader>
          <div className="p-8">
            <form onSubmit={handleUpdateSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Min Price ($)</label>
                  <Input
                    name="minPrice"
                    type="number"
                    value={editFormData.minPrice}
                    onChange={handleEditInputChange}
                    className="h-12 border-gray-300 rounded-lg focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Max Price ($)</label>
                  <Input
                    name="maxPrice"
                    type="number"
                    value={editFormData.maxPrice}
                    onChange={handleEditInputChange}
                    className="h-12 border-gray-300 rounded-lg focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Shipping Charge ($)</label>
                  <Input
                    name="shippingCharge"
                    type="number"
                    value={editFormData.shippingCharge}
                    onChange={handleEditInputChange}
                    className="h-12 border-gray-300 rounded-lg focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-6 h-12 border-gray-300 rounded-lg transition-colors"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isUpdating}
                  className="bg-[#007AFF] hover:bg-blue-600 text-white px-6 h-12 rounded-lg font-medium transition-all"
                >
                  {isUpdating ? "Updating..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[400px] p-0 border-none shadow-2xl rounded-2xl overflow-visible">
          <DialogHeader className="bg-white border-b border-gray-100 px-8 py-6">
            <DialogTitle className="text-xl font-bold text-gray-900">Delete rule</DialogTitle>
          </DialogHeader>
          <div className="p-8 text-center space-y-4">
            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Trash2 className="w-8 h-8 text-[#EF4444]" />
            </div>
            <div className="space-y-2">
                <p className="text-[#111827] text-lg font-bold">Are you sure?</p>
                <p className="text-sm text-[#6B7280]">This action will permanently delete this shipping rule. This cannot be undone.</p>
            </div>
          </div>
          <div className="p-8 pt-4 flex gap-3 justify-center">
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
              className="flex-1 h-12 border-gray-300 rounded-lg text-[#374151]"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="flex-1 h-12 bg-[#EF4444] hover:bg-red-600 rounded-lg font-semibold"
            >
              {isDeleting ? "Deleting..." : "Delete rule"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default ShippingPage;
 