"use client"
import { useForm } from 'react-hook-form';
import { ArrowLeft, Building2, User, Phone, Mail, MapPin, Truck, Download, Loader2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Cookies from 'js-cookie';
import { toast } from 'sonner';

// Types
interface QuotationItem {
    sku: string;
    description: string;
    uom: string;
    quantity: number;
}

interface QuotationDetail {
    id: string;
    companyName: string;
    contactName: string;
    address: string;
    email: string;
    phone: string;
    quotationNo: string;
    status: string;
    fax?: string;
    file?: string;
    comment?: string;
    items: QuotationItem[];
    createdAt: string;
    updatedAt: string;
}

interface QuotationForm {
    comment: string;
}

const QuotationDetails = () => {
    const { register, handleSubmit, setValue } = useForm<QuotationForm>();
    const router = useRouter();
    const params = useParams();
    const id = params.id;

    const [data, setData] = useState<QuotationDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDetail = async () => {
            if (!id) return;
            setIsLoading(true);
            setError(null);
            try {
                const token = Cookies.get("accessToken");
                const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://206.162.244.134:5200/api/v1";

                const response = await fetch(`${baseUrl}/request/${id}`, {
                    method: "GET",
                    headers: {
                        "Authorization": token || "",
                    },
                });

                const result = await response.json();

                if (result.success) {
                    setData(result.data);
                    if (result.data.comment) {
                        setValue("comment", result.data.comment);
                    }
                } else {
                    setError(result.message || "Failed to retrieve quote request details.");
                }
            } catch (err) {
                console.error("Fetch error:", err);
                setError("Something went wrong while connecting to the server.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchDetail();
    }, [id, setValue]);

    const handleDownload = () => {
        if (data?.file) {
            window.open(data.file, '_blank');
        } else {
            toast.error("No file available for download.");
        }
    };

    const [isSubmitting, setIsSubmitting] = useState<string | null>(null);

    const handleStatusUpdate = async (newStatus: 'APPROVE' | 'CANCEL') => {
        setIsSubmitting(newStatus);
        const toastId = toast.loading(`Updating status to ${newStatus}...`);
        try {
            const token = Cookies.get("accessToken");
            const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://206.162.244.134:5200/api/v1";

            const response = await fetch(`${baseUrl}/request/${id}`, {
                method: "PATCH",
                headers: {
                    "Authorization": token || "",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ status: newStatus }),
            });

            const result = await response.json();

            if (result.success) {
                toast.success(result.message || `Quotation ${newStatus.toLowerCase()}d successfully!`, { id: toastId });
                setData(result.data);
            } else {
                toast.error(result.message || "Failed to update status.", { id: toastId });
            }
        } catch (err) {
            console.error("Update error:", err);
            toast.error("An error occurred while updating the status.", { id: toastId });
        } finally {
            setIsSubmitting(null);
        }
    };

    const onSubmit = (formData: QuotationForm) => {
        console.log("Form Data:", formData);
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="h-10 w-10 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 font-medium">Loading details...</p>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <div className="bg-orange-50 p-4 rounded-full mb-4">
                    <AlertCircle className="h-10 w-10 text-orange-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Error</h3>
                <p className="text-gray-600 max-w-md mb-6">{error || "Data not found"}</p>
                <Button onClick={() => router.back()} variant="outline">Go Back</Button>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex items-center gap-4 mb-8">
                <Button onClick={() => router.back()} variant="ghost" size="icon">
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                    <h1 className="text-xl font-bold text-gray-800">Quotation Details: {data.quotationNo}</h1>
                    <p className="text-sm text-gray-500">Placed on {new Date(data.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="ml-auto">
                    <Badge className={`px-4 py-1.5 rounded-full border shadow-none font-medium text-sm transition-all ${data.status === 'APPROVE' ? 'bg-green-50 text-green-600 border-green-200' :
                        data.status === 'SUBMIT' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                            data.status === 'CANCEL' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-gray-50 text-gray-600'
                        }`}>
                        {data.status}
                    </Badge>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                {/* 1. Client Information Card */}
                <Card className="shadow-sm border-gray-200 rounded-xl overflow-hidden">
                    <CardHeader className="pb-3 border-b bg-gray-50/30">
                        <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                            <CardTitle className="text-sm font-bold text-gray-800 uppercase">Client Information</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-12 py-6">
                        <InfoItem icon={<Building2 />} label="Company" value={data.companyName} />
                        <InfoItem icon={<User />} label="Contact" value={data.contactName} />
                        <InfoItem icon={<Phone />} label="Mobile" value={data.phone} />
                        <InfoItem icon={<Mail />} label="Email" value={data.email} />
                        <InfoItem icon={<MapPin />} label="Address" value={data.address} />
                        <InfoItem icon={<Truck />} label="Fax" value={data.fax || "N/A"} />
                    </CardContent>
                </Card>

                {/* 2. Product Selection Card */}
                <Card className="shadow-sm border-gray-200 rounded-xl overflow-hidden">
                    <CardHeader className="pb-3 border-b bg-gray-50/30">
                        <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                            <CardTitle className="text-sm font-bold text-gray-800 uppercase">Product Selection</CardTitle>
                            <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none font-normal ml-2">{data.items.length} rows</Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader className="bg-gray-50/50">
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="w-16 pl-6 text-[10px] font-bold uppercase">Sl</TableHead>
                                    <TableHead className="text-[10px] font-bold uppercase">Product SKU</TableHead>
                                    <TableHead className="text-[10px] font-bold uppercase">Product Description</TableHead>
                                    <TableHead className="text-[10px] font-bold uppercase">UOM</TableHead>
                                    <TableHead className="text-[10px] font-bold uppercase text-right pr-6">Quantity</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {data.items.map((item, index) => (
                                    <TableRow key={index} className="border-b border-gray-100 last:border-0">
                                        <TableCell className="pl-6 py-4 text-xs text-gray-500">{index + 1}</TableCell>
                                        <TableCell className="py-4 text-xs font-semibold text-gray-700">{item.sku}</TableCell>
                                        <TableCell className="py-4 text-xs text-gray-500">{item.description}</TableCell>
                                        <TableCell className="py-4 text-xs text-gray-500">{item.uom}</TableCell>
                                        <TableCell className="py-4 text-xs text-gray-500 text-right pr-6">{item.quantity}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* 3. Comment Section */}
                    <Card className="shadow-sm border-gray-200 rounded-xl overflow-hidden flex flex-col">
                        <CardHeader className="pb-3 border-b bg-gray-50/30">
                            <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                                <CardTitle className="text-sm font-bold text-gray-800 uppercase">Comment</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="py-6 flex-1">
                            <Textarea
                                {...register("comment")}
                                placeholder="No comment provided..."
                                className="min-h-30 bg-gray-50/30 border-gray-200 focus-visible:ring-0 resize-none h-full"
                            />
                        </CardContent>
                    </Card>

                    {/* 4. Additional File Section */}
                    <Card className="shadow-sm border-gray-200 rounded-xl overflow-hidden flex flex-col">
                        <CardHeader className="pb-3 border-b bg-gray-50/30">
                            <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                                <CardTitle className="text-sm font-bold text-gray-800 uppercase">Additional file</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 flex-1 flex flex-col">
                            {data.file ? (
                                <div
                                    onClick={handleDownload}
                                    className="flex-1 min-h-30 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-3 bg-white cursor-pointer hover:bg-gray-50 hover:border-blue-100 transition-all group"
                                >
                                    <Download className="h-8 w-8 text-blue-500 group-hover:scale-110 transition-transform" />
                                    <div className="flex flex-col items-center gap-1 text-center px-4">
                                        <span className="text-sm font-medium text-gray-700">Click to download file</span>
                                        <span className="text-xs text-gray-400 truncate max-w-62.5">{data.file.split('/').pop()}</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex-1 min-h-30 rounded-xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-gray-400 text-sm gap-2">
                                    <AlertCircle className="h-8 w-8 opacity-20" />
                                    <span>No file attached</span>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                    <Button
                        onClick={() => router.back()}
                        type="button"
                        variant="outline"
                        className="flex-1 min-w-30 py-6 border-gray-200 text-gray-600 hover:bg-gray-50 transition-all font-medium rounded-xl"
                    >
                        Back
                    </Button>

                    {data.status !== 'APPROVE' && data.status !== 'CANCEL' && (
                        <>
                            <Button
                                onClick={() => handleStatusUpdate('CANCEL')}
                                type="button"
                                variant="outline"
                                disabled={isSubmitting !== null}
                                className="flex-1 min-w-50 py-6 border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition-all font-medium rounded-xl disabled:opacity-50"
                            >
                                {isSubmitting === 'CANCEL' ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                Reject / Cancel
                            </Button>

                            <Button
                                onClick={() => handleStatusUpdate('APPROVE')}
                                type="button"
                                disabled={isSubmitting !== null}
                                className="flex-1 min-w-50 py-6 bg-green-100 hover:bg-green-200 text-green-800 border-none shadow-none font-medium rounded-xl disabled:opacity-50"
                            >
                                {isSubmitting === 'APPROVE' ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                Approve Quotation
                            </Button>
                        </>
                    )}
                </div>
            </form>
        </div>
    );
};

// Helper Component for Info Items
const InfoItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
    <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
            {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: "h-3.5 w-3.5" }) : null}
            <span>{label}</span>
        </div>
        <span className="text-sm text-gray-700 font-medium ml-5">{value || 'N/A'}</span>
    </div>
);

export default QuotationDetails;
