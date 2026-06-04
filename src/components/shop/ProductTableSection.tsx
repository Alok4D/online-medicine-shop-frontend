import { useFieldArray, UseFormReturn } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FormValues } from "@/types/global";

export function ProductTableSection({ form }: { form: UseFormReturn<FormValues> }) {
    const { fields, append, remove } = useFieldArray({
        name: "products",
        control: form.control,
    });

    return (
        <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
                <div className="flex items-center gap-2 border-l-4 border-blue-700 pl-3">
                    <CardTitle className="text-md font-bold text-slate-700">
                        Product Selection <span className="ml-2 px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full font-normal">{fields.length} rows</span>
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader className="bg-slate-50">
                        <TableRow>
                            <TableHead className="w-12 text-xs uppercase font-bold text-center">Sl</TableHead>
                            <TableHead className="text-xs uppercase font-bold">Product SKU</TableHead>
                            <TableHead className="text-xs uppercase font-bold">Description</TableHead>
                            <TableHead className="text-xs uppercase font-bold">UOM</TableHead>
                            <TableHead className="w-32 text-xs uppercase font-bold">Quantity</TableHead>
                            <TableHead className="w-12 text-xs uppercase font-bold text-center">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {fields.map((field, index) => (
                            <TableRow key={field.id}>
                                <TableCell className="text-center text-slate-500 font-medium">{index + 1}</TableCell>
                                <TableCell><Input placeholder="SKU" {...form.register(`products.${index}.sku`)} /></TableCell>
                                <TableCell><Input placeholder="Description" {...form.register(`products.${index}.description`)} /></TableCell>
                                <TableCell><Input placeholder="UOM" {...form.register(`products.${index}.uom`)} /></TableCell>
                                <TableCell>
                                    <div className="flex items-center border rounded-md w-32 bg-white">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 rounded-none border-r"
                                            onClick={() => {
                                                const currentVal = form.getValues(`products.${index}.quantity`) || 0;
                                                form.setValue(`products.${index}.quantity`, Math.max(0, currentVal - 1));
                                            }}
                                        >
                                            -
                                        </Button>
                                        <Input
                                            className="border-none text-center h-8 focus-visible:ring-0 w-full px-1 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                            type="number"
                                            {...form.register(`products.${index}.quantity`, { valueAsNumber: true })}
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 rounded-none border-l"
                                            onClick={() => {
                                                const currentVal = form.getValues(`products.${index}.quantity`) || 0;
                                                form.setValue(`products.${index}.quantity`, currentVal + 1);
                                            }}
                                        >
                                            +
                                        </Button>
                                    </div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <Button type="button" variant="ghost" size="icon" className="text-red-400 hover:text-red-600" onClick={() => remove(index)}>
                                        <Trash2 size={16} />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <Button type="button" variant="link" onClick={() => append({ sku: "", description: "", uom: "", quantity: 1 })} className="mt-4 text-blue-600 p-0 h-auto">
                    + Add another product line
                </Button>
            </CardContent>
        </Card>
    );
}