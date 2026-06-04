"use client"

import React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Send, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { ClientInfoSection } from "./ClientInfoSection"
import { ProductTableSection } from "./ProductTableSection"
import { FileUploadSection } from "./FileUploadSection"
import { CommentSection } from "./CommentSection"
import { formSchema, FormValues } from "@/types/global"
import { toast } from "sonner"
import { useGetMe } from "@/hooks/useGetMe"
import { useRouter } from "next/navigation"


interface QuotationFormProps {
    initialData: Partial<FormValues>;
}

export function QuotationForm({ initialData }: QuotationFormProps) {

    const router = useRouter();
    const { isAdmin } = useGetMe();
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: initialData as FormValues,
    })

    const onSubmit = async (values: FormValues) => {
        const toastId = toast.loading("Submitting quotation...");
        try {
            const myHeaders = new Headers();
            myHeaders.append("Authorization", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTg1NmQ5MGM1NjVmNzhjN2Y4NTU5ZTIiLCJlbWFpbCI6ImFkbWluQGdtYWlsLmNvbSIsInJvbGUiOiJTVVBFUkFETUlOIiwiaWF0IjoxNzcyMDczMTgwLCJleHAiOjE3NzI2Nzc5ODB9.LE1PYuEhVZVONyAjlVUfaIJ7dpVosF5A4hNfZlQcO6U");

            const formdata = new FormData();
            if (values.file) {
                formdata.append("file", values.file);
            }

            const itemsPayload = {
                companyName: values.companyName,
                contactName: values.contactPerson,
                address: values.shippingAddress,
                email: values.email,
                phone: values.mobile,
                fax: "",
                comment: values.comment || "",
                items: values.products.map(p => ({
                    sku: p.sku,
                    description: p.description,
                    uom: p.uom,
                    quantity: p.quantity
                }))
            };

            formdata.append("items", JSON.stringify(itemsPayload));

            const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://206.162.244.134:5200/api/v1";
            const response = await fetch(`${baseUrl}/request`, {
                method: "POST",
                headers: myHeaders,
                body: formdata,
                redirect: "follow"
            });

            const result = await response.json();

            if (result.success) {
                toast.success(result.message || "Quotation submitted successfully!", { id: toastId });
                form.reset();
            } else {
                toast.error(result.message || "Failed to submit quotation.", { id: toastId });
            }
        } catch (error) {
            console.error("Submission error:", error);
            toast.error("An error occurred while submitting the quotation.", { id: toastId });
        }
    }

    const handleCancel = () => {
        form.reset();
        toast.info("Form reset.");
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <ClientInfoSection form={form} />
                <ProductTableSection form={form} />
                <FileUploadSection form={form} />
                <CommentSection form={form} />

                <div className="flex gap-4 items-center justify-center">
                    <Button
                    onClick={() => router.back()}
                    type="button" variant="outline" className="px-10 h-12 flex-1" >
                        <X className="mr-2 h-4 w-4" /> Cancel
                    </Button>
                    <Button
                        type="submit"
                        className="bg-blue-700 hover:bg-blue-800 px-10 h-12 flex-1"
                        disabled={isAdmin || form.formState.isSubmitting}
                    >
                        <Send className="mr-2 h-4 w-4" />
                        {isAdmin ? "Admin View" : "Submit Quotation"}
                    </Button>
                </div>
            </form>
        </Form>
    )
}