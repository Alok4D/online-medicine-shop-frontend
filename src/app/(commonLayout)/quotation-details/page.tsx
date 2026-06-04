import { QuotationForm } from "@/components/shop/QuotationForm";
import Link from 'next/link';
import { Button } from "@/components/ui/button";

export default function QuotationDetailsPage() {
    const initialData = {
        quotationNo: "QT-NEW",
        companyName: "",
        contactPerson: "",
        mobile: "",
        email: "",
        billingAddress: "",
        shippingAddress: "",
        products: [
            { sku: "", description: "", uom: "", quantity: 1 },
        ],
    };

    return (
        <div className="max-w-[1357px] mx-auto py-16 min-h-screen space-y-8 animate-in fade-in duration-700">
            <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl pb-2">Request a Quote</h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Fill out the form below to receive a customized quotation for your selected products.
                </p>
            </div>
            <QuotationForm initialData={initialData} />
        </div>
    )
}