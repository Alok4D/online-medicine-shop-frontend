import { FormField, FormItem, FormLabel, FormControl } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, User, Phone, Mail, MapPin, Truck } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "@/types/global";

export function ClientInfoSection({ form }: { form: UseFormReturn<FormValues> }) {
    return (
        <Card className="border-none shadow-sm">
            <CardHeader className="pb-4">
                <div className="flex items-center gap-2 border-l-4 border-blue-700 pl-3">
                    <CardTitle className="text-md font-bold text-slate-700">Client Information</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { name: "companyName" as const, label: "Company Name", icon: Building2 },
                    { name: "contactPerson" as const, label: "Contact Person", icon: User },
                    { name: "mobile" as const, label: "Mobile", icon: Phone },
                    { name: "email" as const, label: "Email", icon: Mail },
                    { name: "billingAddress" as const, label: "Billing Address", icon: MapPin },
                    { name: "shippingAddress" as const, label: "Shipping Address", icon: Truck },
                ].map((item) => (
                    <FormField
                        key={item.name}
                        control={form.control}
                        name={item.name}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2 text-slate-600">
                                    <item.icon size={16} /> {item.label}
                                </FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                            </FormItem>
                        )}
                    />
                ))}
            </CardContent>
        </Card>
    );
}