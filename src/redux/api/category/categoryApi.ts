import baseApi from "../baseApi";

export interface CategoryData {
  id: string;
  name: string;
  slug: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CategoriesListResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: CategoryData[];
}   

export interface DiscountedCategory {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  discountPercentage: number;
  discountValidFrom: string;
  discountValidTo: string;
  createdAt: string;
  updatedAt: string;
}

export interface DiscountedCategoriesResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: DiscountedCategory[];
}

const categoryApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Get all categories
    getCategories: builder.query<CategoriesListResponse, void>({
      query: () => ({
        url: "/categories",
        method: "GET",
      }),
      providesTags: ["Category"],
    }),

    // Get discounted categories
    getDiscountedCategories: builder.query<DiscountedCategoriesResponse, void>({
      query: () => ({
        url: "/categories/discounted-categories",
        method: "GET",
      }),
      providesTags: ["Product", "Category"],
    }),
  }),
});

export const { useGetCategoriesQuery, useGetDiscountedCategoriesQuery } = categoryApi;
