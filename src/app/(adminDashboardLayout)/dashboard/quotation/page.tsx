"use client";
import React, { useState, useMemo, useEffect } from 'react';
import { Search, Eye, Loader2, AlertCircle, RefreshCcw, Trash2 } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

interface QuotationItem {
    sku: string;
    description: string;
    uom: string;
    quantity: number;
}

interface Quotation {
    id: string;
    quotationNo: string;
    companyName: string;
    contactName: string;
    address: string;
    email: string;
    phone: string;
    status: 'SUBMIT' | 'APPROVE' | 'CANCEL' | string;
    items: QuotationItem[];
    createdAt: string;
}

const QuotationTable = () => {
    const router = useRouter();

    // --- States ---
    const [quotations, setQuotations] = useState<Quotation[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [quotationToDelete, setQuotationToDelete] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // --- Fetch Data ---
    const fetchQuotations = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const token = Cookies.get("accessToken");
            const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://206.162.244.134:5200/api/v1";

            const response = await fetch(`${baseUrl}/request`, {
                method: "GET",
                headers: {
                    "Authorization": token || "",
                },
            });

            const result = await response.json();

            if (result.success) {
                setQuotations(result.data || []);
            } else {
                setError(result.message || "Failed to retrieve quote requests.");
            }
        } catch (err) {
            console.error("Fetch error:", err);
            setError("Something went wrong while connecting to the server. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchQuotations();
    }, []);

    // --- Search & Filter Logic ---
    const filteredQuotations = useMemo(() => {
        return quotations.filter((item) => {
            const matchesSearch =
                item.quotationNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.companyName.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesStatus =
                statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase();

            return matchesSearch && matchesStatus;
        });
    }, [searchQuery, statusFilter, quotations]);

    const getStatusStyles = (status: string) => {
        const s = status.toUpperCase();
        switch (s) {
            case 'SUBMIT': return 'bg-blue-50 text-blue-500 border-blue-200 hover:bg-blue-100';
            case 'APPROVE': return 'bg-green-50 text-green-500 border-green-200 hover:bg-green-100';
            case 'CANCEL': return 'bg-red-50 text-red-500 border-red-200 hover:bg-red-100';
            default: return 'bg-gray-50';
        }
    };

    const handleDetails = (quotationId: string) => {
        router.push(`/dashboard/quotation/${quotationId}`);
    };

    const handleDeleteClick = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setQuotationToDelete(id);
        setIsDeleteDialogOpen(true);
    };

    const confirmDelete = async () => {
        if (!quotationToDelete) return;

        setIsDeleting(true);
        const toastId = toast.loading("Deleting quotation...");

        try {
            const token = Cookies.get("accessToken");
            const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://206.162.244.134:5200/api/v1";

            const response = await fetch(`${baseUrl}/request/${quotationToDelete}`, {
                method: "DELETE",
                headers: {
                    "Authorization": token || "",
                },
            });

            const result = await response.json();

            if (result.success) {
                toast.success(result.message || "Quotation deleted successfully", { id: toastId });
                setQuotations(prev => prev.filter(q => q.id !== quotationToDelete));
                setIsDeleteDialogOpen(false);
            } else {
                toast.error(result.message || "Failed to delete quotation", { id: toastId });
            }
        } catch (err) {
            console.error("Delete error:", err);
            toast.error("An error occurred while deleting the quotation", { id: toastId });
        } finally {
            setIsDeleting(false);
            setQuotationToDelete(null);
        }
    };

    return (
        <div className="min-h-screen">
            <div className="space-y-6">

                {/* Filter Section */}
                <div className="flex gap-4 items-center bg-white p-4 rounded-lg border shadow-sm">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            placeholder="Search orders id, customers name..."
                            className="pl-10 border-gray-200 h-11"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-45 h-11 border-gray-200 text-gray-600">
                            <SelectValue placeholder="All Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="submit">Submit</SelectItem>
                            <SelectItem value="approve">Approve</SelectItem>
                            <SelectItem value="cancel">Cancel</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-lg border shadow-sm overflow-hidden min-h-[400px] flex flex-col">
                    {isLoading ? (
                        <div className="flex-1 flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
                            <Loader2 className="h-10 w-10 text-blue-600 animate-spin mb-4" />
                            <p className="text-gray-500 font-medium">Loading quotations...</p>
                        </div>
                    ) : error ? (
                        <div className="flex-1 flex flex-col items-center justify-center py-20 text-center px-4 animate-in zoom-in-95 duration-300">
                            <div className="bg-orange-50 p-4 rounded-full mb-4">
                                <AlertCircle className="h-10 w-10 text-orange-500" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">Notice</h3>
                            <p className="text-gray-600 max-w-md mb-6">{error}</p>
                            <Button
                                onClick={fetchQuotations}
                                variant="outline"
                                className="border-blue-200 text-blue-600 hover:bg-blue-50 gap-2"
                            >
                                <RefreshCcw className="h-4 w-4" /> Try Again
                            </Button>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader className="bg-white">
                                <TableRow className="hover:bg-transparent text-nowrap">
                                    <TableHead className="py-5 font-semibold text-gray-600 uppercase text-xs tracking-wider">Quotation No</TableHead>
                                    <TableHead className="py-5 font-semibold text-gray-600 uppercase text-xs tracking-wider">Customer</TableHead>
                                    <TableHead className="py-5 font-semibold text-gray-600 uppercase text-xs tracking-wider">Company</TableHead>
                                    <TableHead className="py-5 font-semibold text-gray-600 uppercase text-xs tracking-wider text-center">Items</TableHead>
                                    <TableHead className="py-5 font-semibold text-gray-600 uppercase text-xs tracking-wider text-center">Status</TableHead>
                                    <TableHead className="py-5 font-semibold text-gray-600 uppercase text-xs tracking-wider text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredQuotations.length > 0 ? (
                                    filteredQuotations.map((item) => (
                                        <TableRow key={item.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                                            <TableCell className="py-4 font-medium text-gray-700">{item.quotationNo}</TableCell>
                                            <TableCell className="py-4 text-gray-600">{item.contactName}</TableCell>
                                            <TableCell className="py-4 text-gray-600">{item.companyName}</TableCell>
                                            <TableCell className="py-4 text-center">
                                                <Badge variant="outline" className="bg-gray-100 text-gray-500 border-none font-normal px-3 py-1">
                                                    {item.items?.length || 0} items
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-4 text-center">
                                                <Badge className={`px-6 py-1.5 rounded-full border shadow-none font-medium text-sm transition-all ${getStatusStyles(item.status)}`}>
                                                    {item.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-4 text-right">
                                                <button
                                                    onClick={() => handleDetails(item.id)}
                                                    className="p-2 hover:bg-gray-100 rounded-full transition-colors inline-block"
                                                >
                                                    <Eye className="h-5 w-5 text-blue-500" />
                                                </button>
                                                <button
                                                    onClick={(e) => handleDeleteClick(item.id, e)}
                                                    className="p-2 hover:bg-red-50 rounded-full transition-colors inline-block"
                                                >
                                                    <Trash2 className="h-5 w-5 text-red-500" />
                                                </button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="h-64 text-center text-gray-500">
                                            <div className="flex flex-col items-center justify-center">
                                                <div className="bg-gray-50 p-4 rounded-full mb-4">
                                                    <Search className="h-8 w-8 text-gray-300" />
                                                </div>
                                                <p className="font-medium">No results found.</p>
                                                <p className="text-sm">Try adjusting your search or filters.</p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-red-600">
                            <AlertCircle className="h-5 w-5" />
                            Confirm Deletion
                        </DialogTitle>
                        <DialogDescription className="py-4">
                            Are you sure you want to delete this quotation request? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button
                            variant="ghost"
                            onClick={() => setIsDeleteDialogOpen(false)}
                            disabled={isDeleting}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={confirmDelete}
                            disabled={isDeleting}
                            className="flex-1 bg-red-600 hover:bg-red-700"
                        >
                            {isDeleting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Deleting...
                                </>
                            ) : (
                                "Delete Request"
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default QuotationTable;
