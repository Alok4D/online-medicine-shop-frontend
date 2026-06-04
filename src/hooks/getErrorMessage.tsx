export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;

  if (error && typeof error === "object") {
    // Check for RTK Query structure { data: { message: "..." } }
    const rtkError = error as { data?: { message?: string }; message?: string };
    if (rtkError.data?.message) return rtkError.data.message;
    if (rtkError.message) return String(rtkError.message);
  }

  return "An unexpected error occurred";
}
