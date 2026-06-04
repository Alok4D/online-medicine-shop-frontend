/* eslint-disable @typescript-eslint/no-explicit-any */

import baseApi from "../baseApi";

// ── Core Entity ────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  description?: string;           // optional – not always present
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  // productCount?: number;       // ← remove or make optional – not in response
}

// ── Response Shapes ───────────────────────────────────────────

export interface CategoriesListResponse {
  success: boolean;
  message: string;
  data: Category[];               // ← flat array, no meta
}

export interface CategorySingleResponse {
  success: boolean;
  message: string;
  data: Category;
}

// ── Input Types ───────────────────────────────────────────────

export interface CategoryCreateInput {
  name: string;
  description?: string;
}

export interface CategoryUpdateInput {
  name?: string;
  description?: string;
  // visible?: boolean;           // ← not used here (you have separate toggle endpoint)
}

// ── RTK Query Definition ──────────────────────────────────────

const categoriesApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Get all categories
    getAllCategories: builder.query<CategoriesListResponse, void>({
      query: () => "/categories",
      providesTags: ["Category"],
    }),

    // Get single category
    getCategoryById: builder.query<CategorySingleResponse, string>({
      query: (id) => `/categories/${id}`,
      providesTags: (result, error, id) => [{ type: "Category", id }],
    }),

    // Create category
    createCategory: builder.mutation<CategorySingleResponse, CategoryCreateInput>({
      query: (body) => ({
        url: "/categories",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Category"],
    }),

    // Update category
    updateCategory: builder.mutation<
      CategorySingleResponse,
      { id: string; data: CategoryUpdateInput }
    >({
      query: ({ id, data }) => ({
        url: `/categories/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Category"],
    }),

    // Delete category
    deleteCategory: builder.mutation<CategorySingleResponse, string>({
      query: (id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category"],
    }),

    // Toggle visibility
    toggleCategoryVisibility: builder.mutation<
      CategorySingleResponse,
      { id: string; visible: boolean }
    >({
      query: ({ id, visible }) => ({
        url: `/categories/${id}/visibility`,
        method: "PATCH",
        body: { visible },
      }),
      invalidatesTags: ["Category"],
    }),
  }),
});

export const {
  useGetAllCategoriesQuery,
  useGetCategoryByIdQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useToggleCategoryVisibilityMutation,
} = categoriesApi;