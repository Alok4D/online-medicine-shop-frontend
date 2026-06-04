"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Eye, Trash2, Edit, Search, Plus, Loader2, Loader } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    useGetProductsQuery,
    useGetProductByIdQuery,
    useDeleteProductMutation,
    useUpdateProductMutation,
} from "@/redux/api/product/productApi";
import Image from "next/image";
import { Pagination } from "@/components/ui/pagination";

const statusOptions = ["All Status", "In Stock", "Out of Stock"];

// Helper function to get status from isInStock
const getStatusFromStock = (isInStock: boolean): string => {
    return isInStock ? "In Stock" : "Out of Stock";
};

// Helper function to map status to isInStock
const mapStatusToStock = (status: string): boolean | undefined => {
    if (status === "All Status") return undefined;
    return status === "In Stock";
};

const ProductPage = () => {
    const router = useRouter();
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
    const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
    const [selectedStatusFilter, setSelectedStatusFilter] = useState("All Status");
    const [searchQuery, setSearchQuery] = useState("");
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);

    // Debounce search - RTK Query will automatically refetch when queryParams change
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(searchQuery);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchQuery(searchQuery);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Reset page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearchQuery, selectedCategoryId, selectedStatusFilter]);

    // Build query params
    const queryParams: {
        page: number;
        limit: number;
        searchTerm?: string;
        categoryId?: string;
        inStock?: boolean;
    } = {
        page: currentPage,
        limit: 12,
    };

    if (debouncedSearchQuery) {
        queryParams.searchTerm = debouncedSearchQuery;
    }
    if (selectedCategoryId && selectedCategoryId !== "all") {
        queryParams.categoryId = selectedCategoryId;
    }
    if (selectedStatusFilter !== "All Status") {
        queryParams.inStock = mapStatusToStock(selectedStatusFilter);
    }

    // Fetch products
    const {
        data: productsResponse,
        isLoading,
        isError,
        error,
        refetch,
    } = useGetProductsQuery(queryParams);

    // Fetch selected product details
    const { data: selectedProductData } = useGetProductByIdQuery(selectedProductId || "", {
        skip: !selectedProductId,
    });

    // Delete product mutation
    const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

    // Update product mutation (for status change)
    const [updateProduct] = useUpdateProductMutation();

    const products = productsResponse?.data || [];
    const meta = productsResponse?.meta;
    const totalPages = meta?.totalPage || 1;

    const handleStatusChange = async (productId: string) => {
        try {
            await updateProduct({
                id: productId,
                data: { stock: products.find((p) => p.id === productId)?.stock || 0 },
            }).unwrap();
            // Note: API doesn't have direct status field, so we might need to update stock
            refetch();
        } catch (error) {
            console.error("Error updating product status:", error);
        }
    };

    const handleViewProduct = (productId: string) => {
        setSelectedProductId(productId);
        setIsProductModalOpen(true);
    };

    const handleEditProduct = (productId: string) => {
        router.push(`/dashboard/products/add?id=${productId}`);
    };

    const handleDeleteClick = (productId: string) => {
        setProductToDelete(productId);
        setDeleteConfirmOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (productToDelete) {
            try {
                await deleteProduct(productToDelete).unwrap();
                setDeleteConfirmOpen(false);
                setProductToDelete(null);
                refetch();
            } catch (error) {
                console.error("Error deleting product:", error);
            }
        }
    };

    const handleCancelDelete = () => {
        setDeleteConfirmOpen(false);
        setProductToDelete(null);
    };

    const handleCloseModal = () => {
        setIsProductModalOpen(false);
        setSelectedProductId(null);
    };

    const getStatusColor = (isInStock: boolean) => {
        return isInStock
            ? "text-green-700 bg-green-100"
            : "text-red-700 bg-red-100";
    };

    const selectedProduct = selectedProductData?.data;

    if (isLoading) {
        return (
            <div className="w-full flex items-center justify-center py-12">
                <Loader className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (isError) {
        const errorMessage =
            error && "message" in error ? String(error.message) : "Unknown error";
        return (
            <div className="w-full flex items-center justify-center py-12">
                <div className="text-red-600">Error loading products: {errorMessage}</div>
            </div>
        );
    }

    return (
        <div className="w-full space-y-6">
            {/* Search and Add Product Section */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search products, orders, customers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <Button
                    onClick={() => router.push("/dashboard/products/add")}
                    className="bg-blue-600 text-white hover:bg-blue-700 px-6"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Products
                </Button>
            </div>

            {/* Filter Section */}
            {/* <div className="flex gap-4">
                <Select value={selectedCategoryId} onValueChange={setSelectedCategoryId}>
                    <SelectTrigger className="w-45 border-gray-300">
                        <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {products.map((product) =>
                            product.category ? (
                                <SelectItem key={product.category.id} value={product.category.id}>
                                    {product.category.name}
                                </SelectItem>
                            ) : null
                        )}
                    </SelectContent>
                </Select>
            </div> */}

            {/* Products Table */}
            <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gray-100 hover:bg-gray-100 border-b border-gray-200">
                            <TableHead className="font-semibold text-gray-700 py-3 px-4">PRODUCTS</TableHead>
                            <TableHead className="font-semibold text-gray-700 py-3 px-4">SKU</TableHead>
                            <TableHead className="font-semibold text-gray-700 py-3 px-4">CATEGORIES</TableHead>
                            <TableHead className="font-semibold text-gray-700 py-3 px-4">PRICE</TableHead>
                            <TableHead className="font-semibold text-gray-700 py-3 px-4">DISCOUNT PRICE</TableHead>
                            <TableHead className="font-semibold text-gray-700 py-3 px-4">STATUS</TableHead>
                            <TableHead className="font-semibold text-gray-700 py-3 px-4">ACTIONS</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                                    No products found
                                </TableCell>
                            </TableRow>
                        ) : (
                            products.map((product) => (
                                <TableRow
                                    key={product.id}
                                    className="border-b border-gray-200 bg-white hover:bg-gray-50"
                                >
                                    <TableCell className="py-3 px-4">
                                        <div className="flex items-center gap-3">
                                            {product.multipleImages?.[0] || product.images ? (
                                                <Image
                                                    src={product.multipleImages?.[0] || product.images || ""}
                                                    alt={product.name}
                                                    width={120}
                                                    height={120}
                                                    className="w-10 h-10 object-cover rounded-md"
                                                />
                                            ) : (
                                                <div className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center">
                                                    <span className="text-xs text-gray-500">IMG</span>
                                                </div>
                                            )}
                                            <div className="flex flex-col">
                                                <span className="font-medium text-gray-900">{product.name}</span>
                                                <div className="flex gap-1 mt-1">
                                                    {product.isFeatured && (
                                                        <span className="bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0.5 rounded-full font-medium">Featured</span>
                                                    )}
                                                    {product.isBestSellingProduct && (
                                                        <span className="bg-orange-100 text-orange-700 text-[10px] px-1.5 py-0.5 rounded-full font-medium">Best Seller</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-gray-700 py-3 px-4 text-sm font-mono">
                                        {product.sku}
                                    </TableCell>
                                    <TableCell className="text-gray-700 py-3 px-4">
                                        {product.category?.name || "N/A"}
                                    </TableCell>
                                    <TableCell className="text-gray-700 py-3 px-4">
                                        <div className="flex flex-col">
                                            <span className={"text-gray-900"}>
                                                ${product.price}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-gray-700 py-3 px-4">
                                        <div className="flex flex-col">
                                            <span className={"text-gray-900"}>
                                                ${product.discountPrice}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-gray-700 py-3 px-4">{product.stock} units</TableCell>

                                    <TableCell className="py-3 px-4">
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => handleViewProduct(product.id)}
                                                className="text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                                                aria-label="View product"
                                            >
                                                <Eye className="h-5 w-5" />
                                            </button>
                                            <button
                                                onClick={() => handleEditProduct(product.id)}
                                                className="text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                                                aria-label="Edit product"
                                            >
                                                <Edit className="h-5 w-5" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(product.id)}
                                                className="text-red-600 hover:text-red-800 transition-colors cursor-pointer"
                                                aria-label="Delete product"
                                                disabled={isDeleting}
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-end mt-4">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={(page) => setCurrentPage(page)}
                    />
                </div>
            )}

            {/* Product Details Modal */}
            <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
                <DialogContent className="sm:max-w-150 bg-white">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-semibold text-gray-900">
                            Product Details
                        </DialogTitle>
                    </DialogHeader>
                    <DialogDescription className="sr-only">
                        View product details and information
                    </DialogDescription>
                    {selectedProduct && (
                        <div className="py-4 space-y-4 max-h-[70vh] overflow-y-auto px-1">
                            <div className="flex flex-col items-center gap-4">
                                {selectedProduct.multipleImages && selectedProduct.multipleImages.length > 0 ? (
                                    <div className="w-full space-y-2">
                                        <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-thin scrollbar-thumb-gray-300">
                                            {selectedProduct.multipleImages.map((img, idx) => (
                                                <div key={idx} className="flex-shrink-0">
                                                    <Image
                                                        src={img}
                                                        alt={`${selectedProduct.name} - ${idx + 1}`}
                                                        className="w-64 h-64 object-cover rounded-md border border-gray-200"
                                                        width={300}
                                                        height={300}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : selectedProduct.images ? (
                                    <Image
                                        src={selectedProduct.images}
                                        alt={selectedProduct.name}
                                        className="w-120 object-cover rounded-md"
                                        width={400}
                                        height={400}
                                    />
                                ) : (
                                    <div className="w-20 h-20 bg-gray-200 rounded-md flex items-center justify-center">
                                        <span className="text-xs text-gray-500">IMG</span>
                                    </div>
                                )}
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {selectedProduct.name}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        {selectedProduct.category?.name || "N/A"}
                                    </p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                                <div>
                                    <p className="text-sm font-medium text-gray-700">Price</p>
                                    <p className="text-lg font-semibold text-gray-900">
                                        ${selectedProduct.price}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-700">Discount Price</p>
                                    <p className="text-lg font-semibold text-gray-900">
                                        ${selectedProduct.discountPrice}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-700">Stock</p>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {selectedProduct.stock} units
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-700">Status</p>
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                            selectedProduct.isInStock
                                        )}`}
                                    >
                                        {getStatusFromStock(selectedProduct.isInStock)}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-700">SKU</p>
                                    <p className="text-sm text-gray-600">{selectedProduct.sku}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-700">Brand</p>
                                    <p className="text-sm text-gray-600">
                                        {selectedProduct.brand?.name || "N/A"}
                                    </p>
                                </div>
                            </div>
                            {selectedProduct.description && (
                                <div className="pt-4 border-t border-gray-200">
                                    <p className="text-sm font-medium text-gray-700 mb-2">Description</p>
                                    <p className="text-sm text-gray-600">{selectedProduct.description}</p>
                                </div>
                            )}
                        </div>
                    )}
                    <DialogFooter className="flex-row justify-end gap-3 mt-6">
                        <Button
                            variant="outline"
                            onClick={handleCloseModal}
                            className="bg-white text-gray-700 border-gray-300 hover:bg-gray-50 px-6 cursor-pointer"
                        >
                            Close
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Modal */}
            <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
                <DialogContent className="sm:max-w-100 bg-white">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-semibold text-gray-900">
                            Delete Product
                        </DialogTitle>
                    </DialogHeader>
                    <DialogDescription className="text-gray-600">
                        Are you sure you want to delete this product? This action cannot be undone.
                    </DialogDescription>
                    <DialogFooter className="flex-row justify-end gap-3 mt-6">
                        <Button
                            variant="outline"
                            onClick={handleCancelDelete}
                            className="bg-white text-gray-700 border-gray-300 hover:bg-gray-50 px-6 cursor-pointer"
                            disabled={isDeleting}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleConfirmDelete}
                            className="bg-red-600 text-white hover:bg-red-700 px-6 cursor-pointer"
                            disabled={isDeleting}
                        >
                            {isDeleting ? (
                                <>
                                    <Loader className="h-4 w-4 mr-2 animate-spin" />
                                    Deleting...
                                </>
                            ) : (
                                "Delete"
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default ProductPage;
