/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import React, { useState } from "react";
import {
  Tag,
  Copy,
  Edit,
  Trash2,
  Plus,
} from "lucide-react";
import { 
  useGetCouponsQuery,
  useCreateCouponMutation,
  useUpdateCouponStatusMutation,
  useDeleteCouponMutation
} from "@/redux/api/couponApi";
import { useGetCategoriesQuery, useGetDiscountedCategoriesQuery } from "@/redux/api/category/categoryApi";
import { useUpdateCategoryPriceMutation } from "@/redux/api/product/productApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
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

import { ICoupon, ICreateCouponPayload } from "@/types/global";

const DiscountPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [showCategoryDiscount, setShowCategoryDiscount] = useState(false);
  const [formData, setFormData] = useState({
    code: "",
    type: "PERCENTAGE" as "PERCENTAGE" | "FIXED",
    value: 0,
    usageLimit: 0,
    categoryId: "",
    validFrom: "",
    validTo: ""
  });
  
  const [categoryDiscountData, setCategoryDiscountData] = useState({
    code: "",
    type: "PERCENTAGE" as "PERCENTAGE" | "FIXED",
    value: 0,
    usageLimit: 0,
    categoryId: "",
    validFrom: "",
    validTo: ""
  });

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [couponToDelete, setCouponToDelete] = useState<string | null>(null);
  const [editingCoupon, setEditingCoupon] = useState<ICoupon | null>(null);
  const [editFormData, setEditFormData] = useState({
    code: "",
    type: "PERCENTAGE" as "PERCENTAGE" | "FIXED",
    value: 0,
    usageLimit: 0,
    categoryId: "",
    validFrom: "",
    validTo: ""
  });

  const { data: couponsData, isLoading } = useGetCouponsQuery();
  const { data: categoriesData } = useGetCategoriesQuery();
  const { data: discountedCategoriesData } = useGetDiscountedCategoriesQuery();
  const [createCoupon, { isLoading: isCreating }] = useCreateCouponMutation();
  const [updateCouponStatus, { isLoading: isUpdating }] = useUpdateCouponStatusMutation();
  const [deleteCoupon, { isLoading: isDeleting }] = useDeleteCouponMutation();
  const [updateCategoryPrice, { isLoading: isUpdatingCategory }] = useUpdateCategoryPriceMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "value" || name === "usageLimit" ? Number(value) : value
    }));
  };

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: name === "value" || name === "usageLimit" ? Number(value) : value
    }));
  };

  const handleTypeChange = (value: string) => {
    setFormData((prev) => ({ ...prev, type: value as "PERCENTAGE" | "FIXED" }));
  };

  const handleCategoryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, categoryId: value === "none" ? "" : value }));
  };

  const handleCategoryDiscountInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCategoryDiscountData((prev) => ({
      ...prev,
      [name]: name === "value" || name === "usageLimit" ? Number(value) : value
    }));
  };

  const handleCategoryDiscountCategoryChange = (value: string) => {
    setCategoryDiscountData((prev) => ({ ...prev, categoryId: value === "none" ? "" : value }));
  };

  const handleCategoryDiscountSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!categoryDiscountData.categoryId || !categoryDiscountData.validFrom || !categoryDiscountData.validTo || !categoryDiscountData.value) {
        toast.error("Please fill in all required fields (Category, Discount Value, and Dates)");
        return;
      }

      const payload = {
        categoryId: categoryDiscountData.categoryId,
        percentage: Number(categoryDiscountData.value),
        validFrom: new Date(categoryDiscountData.validFrom).toISOString(),
        validTo: new Date(categoryDiscountData.validTo).toISOString()
      };

      const result = await updateCategoryPrice(payload).unwrap();

      toast.success(result.message || `Category discount applied successfully for ${result.data.count} products`);
      setShowCategoryDiscount(false);
      setCategoryDiscountData({
        code: "",
        type: "PERCENTAGE",
        value: 0,
        usageLimit: 0,
        categoryId: "",
        validFrom: "",
        validTo: ""
      });
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || "Failed to apply category discount");
    }
  };

  const handleEditTypeChange = (value: string) => {
    setEditFormData((prev) => ({ ...prev, type: value as "PERCENTAGE" | "FIXED" }));
  };

  const handleEditCategoryChange = (value: string) => {
    setEditFormData((prev) => ({ ...prev, categoryId: value === "none" ? "" : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!formData.code || !formData.validFrom || !formData.validTo) {
        toast.error("Please fill in all required fields");
        return;
      }

      const payload: any = {
        ...formData,
        validFrom: new Date(formData.validFrom).toISOString(),
        validTo: new Date(formData.validTo).toISOString()
      };
      if (!payload.categoryId) {
        delete payload.categoryId;
      }

      await createCoupon(payload).unwrap();

      toast.success("Coupon created successfully");
      setShowForm(false);
      setFormData({
        code: "",
        type: "PERCENTAGE",
        value: 0,
        usageLimit: 0,
        categoryId: "",
        validFrom: "",
        validTo: ""
      });
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || "Failed to create coupon");
    }
  };

  const handleEditClick = (coupon: ICoupon) => {
    setEditingCoupon(coupon);
    setEditFormData({
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      usageLimit: coupon.usageLimit,
      categoryId: coupon.categoryId || "",
      validFrom: new Date(coupon.validFrom).toISOString().split('T')[0],
      validTo: new Date(coupon.validTo).toISOString().split('T')[0]
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCoupon) return;
    try {
      if (!editFormData.code || !editFormData.validFrom || !editFormData.validTo) {
        toast.error("Please fill in all required fields");
        return;
      }

      const payload: any = {
        ...editFormData,
        validFrom: new Date(editFormData.validFrom).toISOString(),
        validTo: new Date(editFormData.validTo).toISOString()
      };
      if (!payload.categoryId) {
        payload.categoryId = null; // or handle according to backend
      }

      await updateCouponStatus({
        id: editingCoupon.id,
        data: payload as Partial<ICreateCouponPayload>
      }).unwrap();

      toast.success("Coupon updated successfully");
      setIsEditModalOpen(false);
      setEditingCoupon(null);
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || "Failed to update coupon");
    }
  };

  const handleDeleteClick = (id: string) => {
    setCouponToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {

    if (!couponToDelete) return;
    try {
      await deleteCoupon(couponToDelete).unwrap();
      toast.success("Coupon deleted successfully");
      setIsDeleteModalOpen(false);
      setCouponToDelete(null);
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || "Failed to delete coupon");
    }
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Coupon code copied to clipboard");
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
      <div className="flex justify-end">
        <Button
          onClick={() => setShowForm(!showForm)}
          className={`${showForm ? 'bg-[#F3F4F6] text-[#374151] hover:bg-gray-200' : 'bg-[#007AFF] text-white hover:bg-blue-600'} transition-all px-6`}
        >
          {showForm ? (
            "Hide Form"
          ) : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              Create Coupon
            </>
          )}
        </Button>
      </div>

      {/* Form Section */}
      {showForm && (
        <Card className="border border-gray-200 shadow-sm rounded-md overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <CardHeader className="bg-white border-b border-gray-100 px-8 py-6">
            <CardTitle className="text-xl font-semibold text-[#111827]">Create New Coupon</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Coupon Code</label>
                  <Input
                    name="code"
                    value={formData.code}
                    onChange={handleInputChange}
                    placeholder="e.g., SAVE25"
                    className="h-12 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Discount Type</label>
                  <Select value={formData.type} onValueChange={handleTypeChange}>
                    <SelectTrigger className="h-12 border-gray-300 rounded-lg">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PERCENTAGE">Percentage</SelectItem>
                      <SelectItem value="FIXED">Fixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Discount Value</label>
                  <Input
                    name="value"
                    type="number"
                    value={formData.value}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="h-12 border-gray-300 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Usage Limit</label>
                  <Input
                    name="usageLimit"
                    type="number"
                    value={formData.usageLimit}
                    onChange={handleInputChange}
                    placeholder="Unlimited"
                    className="h-12 border-gray-300 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Valid From</label>
                  <Input
                    name="validFrom"
                    type="date"
                    value={formData.validFrom}
                    onChange={handleInputChange}
                    className="h-12 border-gray-300 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Valid To</label>
                  <Input
                    name="validTo"
                    type="date"
                    value={formData.validTo}
                    onChange={handleInputChange}
                    className="h-12 border-gray-300 rounded-lg"
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isCreating}
                  className="bg-[#007AFF] hover:bg-blue-600 text-white px-8 h-11 rounded-lg font-medium"
                >
                  {isCreating ? "Creating..." : "Create Coupon"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="px-8 h-11 border-gray-300 rounded-lg text-[#374151]"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Table Section */}
      <Card className="border border-gray-200 shadow-sm rounded-md overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-[#F9FAFB]">
              <TableRow className="border-b border-gray-200">
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider">Coupone Code</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider">Type</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider">Value</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider">Valid Period</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider">Usage</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider">Status</TableHead>
                <TableHead className="py-4 px-6 text-[#4B5563] font-semibold uppercase text-xs tracking-wider text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {couponsData?.data?.map((coupon) => (
                <TableRow key={coupon.id} className="border-b border-gray-100 hover:bg-[#F9FAFB] transition-colors">
                  <TableCell className="py-5 px-6">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-50 p-2 rounded-lg text-[#007AFF]">
                        <Tag className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-[#111827]">{coupon.code}</span>
                      <button
                        onClick={() => copyToClipboard(coupon.code)}
                        className="text-gray-400 hover:text-blue-500 transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                  <TableCell className="py-5 px-6 text-[#4B5563] font-medium capitalize">
                    {coupon.type.toLowerCase()}
                  </TableCell>
                  <TableCell className="py-5 px-6 text-[#111827] font-semibold">
                    {coupon.type === "PERCENTAGE" ? `${coupon.value}%` : `$${coupon.value}`}
                  </TableCell>
                  <TableCell className="py-5 px-6 text-[#4B5563] text-sm tabular-nums">
                    {new Date(coupon.validFrom).toLocaleDateString()} to {new Date(coupon.validTo).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="py-5 px-6 text-[#111827] font-semibold tabular-nums">
                    {coupon.usedCount}/{coupon.usageLimit}
                  </TableCell>
                  <TableCell className="py-5 px-6">
                    <Badge className={`${coupon.status === "Active"
                        ? 'bg-[#ECFDF5] text-[#059669] border-[#10B981]'
                        : 'bg-[#F9FAFB] text-[#6B7280] border-[#D1D5DB]'
                      } px-3 py-1 rounded-full font-medium border text-xs`}>
                      {coupon.status === "Active" ? "Active" : "Expired"}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-5 px-6 text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-[#007AFF] hover:bg-blue-50"
                        onClick={() => handleEditClick(coupon)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-[#EF4444] hover:bg-red-50"
                        onClick={() => handleDeleteClick(coupon.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {(!couponsData?.data || couponsData.data.length === 0) && (
                <TableRow>
                  <TableCell colSpan={7} className="py-12 text-center text-gray-500 italic">
                    No coupons found. Create one to get started!
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Coupon Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border-none shadow-2xl">
          <DialogHeader className="bg-white border-b border-gray-100 px-8 py-6">
            <DialogTitle className="text-xl font-semibold text-[#111827]">Edit Coupon</DialogTitle>
          </DialogHeader>
          <div className="p-8">
            <form onSubmit={handleUpdateSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Coupon Code</label>
                  <Input
                    name="code"
                    value={editFormData.code}
                    onChange={handleEditInputChange}
                    className="h-12 border-gray-300 rounded-lg focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Discount Type</label>
                  <Select value={editFormData.type} onValueChange={handleEditTypeChange}>
                    <SelectTrigger className="h-12 border-gray-300 rounded-lg">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PERCENTAGE">Percentage</SelectItem>
                      <SelectItem value="FIXED">Fixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Category</label>
                  <Select value={editFormData.categoryId || "none"} onValueChange={handleEditCategoryChange}>
                    <SelectTrigger className="h-12 border-gray-300 rounded-lg">
                      <SelectValue placeholder="Select category (Optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Category (Global)</SelectItem>
                      {categoriesData?.data?.map((category) => (
                        <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Discount Value</label>
                  <Input
                    name="value"
                    type="number"
                    value={editFormData.value}
                    onChange={handleEditInputChange}
                    className="h-12 border-gray-300 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Usage Limit</label>
                  <Input
                    name="usageLimit"
                    type="number"
                    value={editFormData.usageLimit}
                    onChange={handleEditInputChange}
                    className="h-12 border-gray-300 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Valid From</label>
                  <Input
                    name="validFrom"
                    type="date"
                    value={editFormData.validFrom}
                    onChange={handleEditInputChange}
                    className="h-12 border-gray-300 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4B5563]">Valid To</label>
                  <Input
                    name="validTo"
                    type="date"
                    value={editFormData.validTo}
                    onChange={handleEditInputChange}
                    className="h-12 border-gray-300 rounded-lg"
                  />
                </div>
              </div>
              <DialogFooter className="pt-4 gap-3 sm:justify-start">
                <Button
                  type="submit"
                  disabled={isUpdating}
                  className="bg-[#007AFF] hover:bg-blue-600 text-white px-8 h-11 rounded-lg font-medium"
                >
                  {isUpdating ? "Updating..." : "Save Changes"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-8 h-11 border-gray-300 rounded-lg"
                >
                  Cancel
                </Button>
              </DialogFooter>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden border-none shadow-2xl">
          <DialogHeader className="bg-white border-b border-gray-100 px-8 py-6">
            <DialogTitle className="text-xl font-bold text-gray-900">Delete Coupon</DialogTitle>
          </DialogHeader>
          <div className="p-8 text-center">
            <p className="text-[#4B5563] text-lg">Are you sure you want to delete this coupon?</p>
            <p className="text-sm text-gray-400 mt-2">This action cannot be undone.</p>
          </div>
          <DialogFooter className="p-8 bg-gray-50 flex gap-3 sm:justify-center">
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-8 h-11 border-gray-300 rounded-lg text-[#374151]"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="px-8 h-11 bg-[#EF4444] hover:bg-red-600 rounded-lg font-semibold"
            >
              {isDeleting ? "Deleting..." : "Delete Coupon"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Category Discount Modal (As shown in image) */}
      <Dialog open={showCategoryDiscount} onOpenChange={setShowCategoryDiscount}>
        <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden border-none shadow-2xl rounded-3xl">
          <div className="bg-white p-10">
            <h2 className="text-3xl font-bold text-[#111827] mb-8">Add Category Discount</h2>
            
            <form onSubmit={handleCategoryDiscountSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {/* Select Category */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#374151]">Select Category</label>
                  <Select value={categoryDiscountData.categoryId || ""} onValueChange={handleCategoryDiscountCategoryChange}>
                    <SelectTrigger className="h-14 border-[#E5E7EB] rounded-md  text-[#6B7280]">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-[#E5E7EB]">
                      {categoriesData?.data?.map((category) => (
                        <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Discount Type */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#374151]">Discount Type</label>
                  <div className="h-14 border-[#E5E7EB] px-4 rounded-md border flex items-center bg-gray-50 text-[#6B7280]">
                    Percentage
                  </div>
                </div>



                {/* Discount Value */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#374151]">Discount Value</label>
                  <Input 
                    name="value"
                    type="number"
                    value={categoryDiscountData.value === 0 ? "" : categoryDiscountData.value}
                    onChange={handleCategoryDiscountInputChange}
                    placeholder="200"
                    className="h-14 border-[#E5E7EB] rounded-md  text-[#111827] placeholder:text-[#9CA3AF]"
                  />
                </div>

                {/* Valid From */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#374151]">Valid From</label>
                  <Input 
                    name="validFrom"
                    type="date"
                    value={categoryDiscountData.validFrom}
                    onChange={handleCategoryDiscountInputChange}
                    className="h-14 border-[#E5E7EB] rounded-md  text-[#111827]"
                  />
                </div>

                {/* Valid To */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#374151]">Valid To</label>
                  <Input 
                    name="validTo"
                    type="date"
                    value={categoryDiscountData.validTo}
                    onChange={handleCategoryDiscountInputChange}
                    className="h-14 border-[#E5E7EB] rounded-md  text-[#111827]"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-x-4 pt-4">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => setShowCategoryDiscount(false)}
                  className="px-10 h-14 border-[#E5E7EB] rounded-md text-[#374151] font-medium hover:bg-gray-50 bg-white"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={isUpdatingCategory}
                  className="bg-[#007AFF] hover:bg-blue-600 text-white px-10 h-14 rounded-md font-medium shadow-sm shadow-[#007AFF33]"
                >
                  {isUpdatingCategory ? "Updating..." : "Update Category Price"}
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      {/* Category Discounts List */}
      <div className="mt-8 space-y-4">
 <div className="flex justify-between items-center">
         <h3 className="text-lg font-bold text-[#111827]">Category Discounts</h3>
        
      {/* Header */}
      <div>
        <Button
          onClick={() => setShowCategoryDiscount(!showCategoryDiscount)}
          className={`${showCategoryDiscount ? 'bg-[#F3F4F6] text-[#374151] hover:bg-gray-200' : 'bg-[#007AFF] text-white hover:bg-blue-600'} transition-all px-6`}
        >
          {showCategoryDiscount ? (
            "Hide Form"
          ) : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              Create Category Discount
            </>
          )}
        </Button>
      </div>
 </div>
        {(!discountedCategoriesData?.data || discountedCategoriesData.data.length === 0) ? (
          <div className="p-8 text-center bg-white border border-dashed border-gray-300 rounded-2xl text-gray-400 italic">
            No Category Discount Found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {discountedCategoriesData?.data?.map((category) => {
              return (
                <div key={category.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-start group hover:border-[#007AFF] transition-all">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#007AFF] bg-blue-50 px-2 py-0.5 rounded-full uppercase">
                        {category.name}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-[#111827]">
                      {category.discountPercentage}% OFF
                    </h4>
                    <p className="text-xs text-gray-500">
                      Valid: {new Date(category.discountValidFrom).toLocaleDateString()} - {new Date(category.discountValidTo).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-[#007AFF]"
                      onClick={() => {
                        setCategoryDiscountData({
                          code: "", // Code not applicable for category discount from this API
                          type: "PERCENTAGE",
                          value: category.discountPercentage,
                          usageLimit: 0,
                          categoryId: category.id,
                          validFrom: new Date(category.discountValidFrom).toISOString().split('T')[0],
                          validTo: new Date(category.discountValidTo).toISOString().split('T')[0]
                        });
                        setShowCategoryDiscount(true);
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};

export default DiscountPage;
