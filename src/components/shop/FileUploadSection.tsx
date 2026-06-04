import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "@/types/global";

export function FileUploadSection({ form }: { form: UseFormReturn<FormValues> }) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            form.setValue("file", file); // Or handle according to your required strategy
        }
    };

    const removeFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setFileName(null);
        form.setValue("file", undefined);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <Card className="border-none shadow-sm">
            <CardHeader>
                <div className="flex items-center gap-2 border-l-4 border-blue-700 pl-3">
                    <CardTitle className="text-md font-bold text-slate-700">Add Additional file</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <div
                    className="border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center bg-slate-50/50 cursor-pointer hover:bg-slate-50 transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        type="file"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.xls,.xlsx"
                    />
                    {fileName ? (
                        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-md shadow-sm border border-slate-200">
                            <span className="text-sm font-medium text-slate-700">{fileName}</span>
                            <button type="button" onClick={removeFile} className="text-red-500 hover:text-red-700">
                                <X size={16} />
                            </button>
                        </div>
                    ) : (
                        <>
                            <UploadCloud className="text-slate-400 mb-4" size={40} />
                            <p className="text-sm font-medium text-slate-600">Click to upload file</p>
                            <p className="text-xs text-slate-400 mt-1">PDF, Excel, Doc up to 5MB</p>
                        </>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}