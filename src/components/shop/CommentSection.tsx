import { FormField, FormItem, FormControl } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "@/types/global";

export function CommentSection({ form }: { form: UseFormReturn<FormValues> }) {
    return (
        <Card className="border-none shadow-sm">
            <CardHeader>
                <div className="flex items-center gap-2 border-l-4 border-blue-700 pl-3">
                    <CardTitle className="text-md font-bold text-slate-700">Comment</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Textarea placeholder="Write your comment" className="min-h-30" {...field} />
                            </FormControl>
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>
    );
}