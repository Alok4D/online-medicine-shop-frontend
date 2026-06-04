/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useState, useEffect } from "react";
import { 
  Search, 
  Database,
  Loader,
  Building2,
  Star,
  MessageSquare,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { 
  useGetAllBrandsQuery, 
  useToggleBrandStatusMutation, 
  Brand, 
  useBulkReviewBrandMutation 
} from "@/redux/api/brand/brandsApi";
import { toast } from "sonner";

export default function BrandsManagementPage() {
  const { data: brandsData, isLoading } = useGetAllBrandsQuery();
  const [toggleBrandStatus] = useToggleBrandStatusMutation();
  const [bulkReviewBrand, { isLoading: isReviewAdding }] = useBulkReviewBrandMutation();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  
  // Form state for bulk review
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewComment, setReviewComment] = useState("");

  const handleBulkReview = async () => {
    if (!selectedBrand) return;

    if (!reviewComment.trim()) {
      toast.error("Please enter a review message");
      return;
    }

    try {
      const response = await bulkReviewBrand({
        id: selectedBrand.id,
        rating: Number(reviewRating),
        comment: reviewComment
      }).unwrap();

      if (response.success) {
        toast.success(response.message || "Bulk reviews added successfully");
        setIsReviewDialogOpen(false);
        setReviewComment("");
        setReviewRating("5");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong while adding reviews");
    }
  };

  const itemsPerPage = 10;

  const brands = brandsData?.data || [];

  const handleToggleStatus = async (brandId: string, newStatus: boolean) => {
    try {
      const response = await toggleBrandStatus({ 
        id: brandId, 
        isActive: newStatus 
      }).unwrap();
      
      if (response.success) {
        toast.success(response.message || `Brand is now ${newStatus ? 'Active' : 'Inactive'}`);
      }
    } catch (error: unknown) {
      const apiError = error as { data?: { message?: string } };
      toast.error(apiError?.data?.message || "Failed to update status");
    }
  };

  const filteredBrands = brands.filter(brand => 
    brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    brand.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalItems = filteredBrands.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedBrands = filteredBrands.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to first page on search
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <div className="p-6 md:p-10 space-y-8 bg-[#F8FAFC] min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-1"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
                <Database className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-medium text-gray-900 tracking-tight">Brands Management</h1>
          </div>
          <p className="text-gray-500 text-md max-w-4xl">
            Control your ecosystem and monitor brand visibility across the medical supply market.
          </p>
        </motion.div>

      

        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-wrap items-center gap-4"
        >
  <h2 className="text-2xl font-medium text-gray-900 tracking-tight">Total brands: {brands.length}</h2>
        </motion.div>
      </div>

      <div>
          <CardHeader className=" border-b border-gray-50 flex flex-row justify-end items-center">
            <div className="relative w-full max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none group-focus-within:text-blue-500 transition-colors" />
              <Input 
                placeholder="Scan brands, IDs or categories..." 
                className="pl-12 h-14 rounded-2xl bg-gray-50/50 border-gray-100 font-medium placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all text-base"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardHeader>
      </div>

      {/* Main Table Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-none rounded-xl overflow-hidden bg-white">
        
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-40 bg-gray-50/20 backdrop-blur-sm">
                <div className="relative">
                    <Loader className="h-16 w-16 text-blue-600 animate-spin" />
                    <div className="absolute inset-0 bg-blue-600/10 blur-xl rounded-full"></div>
                </div>
                <p className="text-gray-400 mt-6 font-bold text-lg animate-pulse">Syncing Database...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table className="relative">
                  <TableHeader>
                    <TableRow className="border-b border-gray-50 hover:bg-transparent">
                      <TableHead className="py-6 px-10 text-[18px] font-medium text-gray-400 tracking-widest">Brand Name</TableHead>
                      <TableHead className="py-6 text-center text-[18px] font-medium text-gray-400 tracking-widest">Visibility Toggle</TableHead>
                      <TableHead className="py-6 pr-10 text-right text-[18px] font-medium text-gray-400 tracking-widest">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence mode="popLayout">
                      {paginatedBrands.length > 0 ? (
                        paginatedBrands.map((brand, idx) => (
                          <motion.tr 
                            key={brand.id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2, delay: idx * 0.01 }}
                            className="group hover:bg-[#F8FAFC] transition-all duration-300 border-b border-gray-50 last:border-0"
                          >
                            <TableCell className="py-8 px-10">
                              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{brand.name}</h3>
                            </TableCell>
                            
                            <TableCell className="py-8 text-center">
                              <div className="flex justify-center items-center gap-4">
                                {brand.isActive ? (
                                  <Badge variant="success" className="h-7 rounded-full px-3 border shadow-sm text-[10px] font-black uppercase tracking-widest">Active</Badge>
                                ) : (
                                  <Badge variant="secondary" className="h-7 rounded-full px-3 border text-[10px] font-black uppercase tracking-widest">Inactive</Badge>
                                )}
                                <motion.div whileTap={{ scale: 0.9 }}>
                                    <Switch 
                                        checked={brand.isActive} 
                                        onCheckedChange={(checked) => handleToggleStatus(brand.id, checked)}
                                        className="h-7 w-12 data-[state=checked]:bg-blue-600 shadow-inner" 
                                    />
                                </motion.div>
                              </div>
                            </TableCell>

                            <TableCell className="py-8 pr-10 text-right">
                              <Button 
                                onClick={() => {
                                  setSelectedBrand(brand);
                                  setIsReviewDialogOpen(true);
                                }}
                                variant="outline"
                                className="h-10 rounded-xl border-blue-100 bg-blue-50/50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all font-bold gap-2"
                              >
                                <Star className="h-4 w-4" />
                                Bulk Review
                              </Button>
                            </TableCell>
                          </motion.tr>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={5} className="py-40 bg-gray-50/10">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center gap-6"
                            >
                              <div className="relative">
                                  <div className="h-32 w-32 rounded-[2rem] bg-white shadow-2xl flex items-center justify-center border border-gray-100 rotate-12">
                                    <Building2 className="h-16 w-16 text-gray-200" />
                                  </div>
                                  <div className="absolute -bottom-2 -right-2 h-12 w-12 rounded-2xl bg-blue-500 flex items-center justify-center text-white shadow-lg -rotate-12">
                                      <Search className="h-6 w-6" />
                                  </div>
                              </div>
                              <div className="text-center space-y-2">
                                <h3 className="text-2xl font-black text-gray-900 tracking-tight">Empty Signal</h3>
                                <p className="text-gray-400 font-bold max-w-[280px]">No brands matched your current selection filters.</p>
                              </div>
                              <Button 
                                variant="outline" 
                                onClick={() => setSearchTerm("")}
                                className="h-12 border-2 border-dashed border-gray-200 text-gray-500 hover:border-blue-500 hover:text-blue-600 rounded-2xl px-8 font-black uppercase text-xs tracking-widest transition-all"
                              >
                                Reset Search
                              </Button>
                            </motion.div>
                          </TableCell>
                        </TableRow>
                      )}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
          <div className="bg-white p-8 flex items-center justify-between border-t border-gray-100">
             <div className="text-sm font-medium uppercase text-gray-500 tracking-widest flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
                Showing <span className="text-gray-900">{paginatedBrands.length}</span> of <span className="text-gray-900">{totalItems}</span> total brands
             </div>
             
             <div className="flex items-center gap-3">
                {/* Previous Button */}
                <Button 
                  variant="outline" 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="rounded-xl h-12 w-12 border-gray-100 bg-gray-50/50 text-gray-400 hover:bg-white hover:text-blue-600 hover:border-blue-200 transition-all disabled:opacity-30 disabled:hover:bg-gray-50/50"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>

                {/* Page Numbers */}
                <div className="flex items-center gap-2">
                    {/* Simplified Pagination Logic to show roughly like the image */}
                    {(() => {
                      const pages = [];
                      const showMax = 7;
                      
                      if (totalPages <= showMax + 2) {
                        for (let i = 1; i <= totalPages; i++) pages.push(i);
                      } else {
                        // Logic similar to image: [1, 2, 3, 4, 5, 6, 7, '...', last-1, last]
                        // For simplicity in this UI demo, we'll show pages 1 to 5, then ... then the last page
                        // if current page is far from start/end
                        
                        if (currentPage <= 4) {
                            for (let i = 1; i <= 5; i++) pages.push(i);
                            pages.push('...');
                            pages.push(totalPages);
                        } else if (currentPage >= totalPages - 3) {
                            pages.push(1);
                            pages.push('...');
                            for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
                        } else {
                            pages.push(1);
                            pages.push('...');
                            for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
                            pages.push('...');
                            pages.push(totalPages);
                        }
                      }

                      return pages.map((page, idx) => {
                        if (page === '...') {
                            return <span key={`sep-${idx}`} className="px-2 text-gray-300 font-bold">...</span>;
                        }
                        
                        const isSelected = currentPage === page;
                        
                        return (
                          <Button 
                            key={`page-${page}`}
                            variant="outline"
                            onClick={() => setCurrentPage(page as number)}
                            className={`rounded-xl h-12 w-12 font-bold transition-all border-2 ${
                              isSelected 
                                ? "border-blue-500 text-blue-600 bg-blue-50/10 shadow-sm" 
                                : "border-gray-100 text-gray-500 bg-white hover:border-blue-200 hover:text-blue-500"
                            }`}
                          >
                            {page}
                          </Button>
                        );
                      });
                    })()}
                </div>

                {/* Next Button */}
                <Button 
                  variant="outline" 
                  disabled={currentPage === totalPages || totalPages === 0}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="rounded-xl h-12 w-12 border-gray-100 bg-gray-50/50 text-gray-400 hover:bg-white hover:text-blue-600 hover:border-blue-200 transition-all disabled:opacity-30 disabled:hover:bg-gray-50/50"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
             </div>
          </div>
        </Card>
      </motion.div>

      {/* Bulk Review Dialog */}
      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-[2rem] border-none shadow-2xl bg-white p-8">
          <DialogHeader className="space-y-4">
            <div className="h-14 w-14 rounded-2xl bg-amber-50 flex items-center justify-center">
              <Star className="h-7 w-7 text-amber-500 fill-amber-500" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-gray-900">Add Bulk Reviews</DialogTitle>
              <DialogDescription className="text-gray-500 text-base mt-2">
                This review will be added to <span className="font-bold text-blue-600">all products</span> under the <span className="font-bold text-blue-600">{selectedBrand?.name}</span> brand.
              </DialogDescription>
            </div>
          </DialogHeader>

          <div className="grid gap-6 py-6">
            <div className="space-y-3">
              <Label htmlFor="rating" className="text-sm font-black uppercase tracking-widest text-gray-400">Rating Scale</Label>
              <Select value={reviewRating} onValueChange={setReviewRating}>
                <SelectTrigger className="h-14 rounded-2xl bg-gray-50 border-gray-100 font-bold focus:ring-4 focus:ring-blue-50 transition-all">
                  <SelectValue placeholder="Select rating" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-gray-100 shadow-xl p-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <SelectItem 
                      key={rating} 
                      value={rating.toString()}
                      className="rounded-xl font-bold py-3 px-4 focus:bg-blue-50 focus:text-blue-600 cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex">
                           {[...Array(rating)].map((_, i) => (
                             <Star key={i} className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                           ))}
                        </div>
                        <span>{rating} Stars {rating === 5 ? '(Excellent)' : rating === 1 ? '(Poor)' : ''}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="comment" className="text-sm font-black uppercase tracking-widest text-gray-400">Review Message</Label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                <Textarea 
                  id="comment" 
                  placeholder="Share details about product quality, medical applications, or technician feedback..."
                  className="min-h-[150px] rounded-2xl bg-gray-50 border-gray-100 pl-12 pt-4 font-medium placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all resize-none text-base"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4">
            <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsReviewDialogOpen(false)}
                className="h-14 w-full rounded-xl font-medium text-sm border-gray-200 hover:bg-gray-50 px-8 transition-colors"
            >
                Cancel
            </Button>
            <Button 
                type="button" 
                disabled={isReviewAdding}
                className="h-14 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-10 font-medium text-sm shadow-lg shadow-blue-200 transition-all active:scale-95 group disabled:opacity-70"
                onClick={handleBulkReview}
            >
                {isReviewAdding ? (
                   <>
                     <Loader className="mr-2 h-4 w-4 animate-spin" />
                     Applying...
                   </>
                ) : (
                  <>
                    Push to All Products
                    <motion.span 
                        animate={{ x: [0, 5, 0] }} 
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <Star className="ml-2 h-4 w-4" />
                    </motion.span>
                  </>
                )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Visual background details */}
      <div className="fixed top-[15%] left-[5%] -z-10 pointer-events-none opacity-[0.03]">
        <div className="text-[20rem] font-black text-blue-900 leading-none select-none tracking-tighter italic">EE</div>
      </div>
    </div>
  );
}