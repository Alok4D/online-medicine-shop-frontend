import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateAverageRating(reviews?: { rating: number }[]) {
  if (!reviews || reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Number((sum / reviews.length).toFixed(1));
}
export function parseProductImages(images: string | null | undefined, multipleImages?: string[]): string[] {
  if (multipleImages && multipleImages.length > 0) {
    return multipleImages;
  }
  
  if (!images) return [];
  const trimmed = images.trim();
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch (e) {
      return [trimmed];
    }
  }
  return [trimmed];
}
