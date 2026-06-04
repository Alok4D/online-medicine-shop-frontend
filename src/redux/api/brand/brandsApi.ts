
import baseApi from "../baseApi";

// ── Core Entity ────────────────────────────────────────────────

export interface Brand {
  id: string;
  name: string;
  logo?: string | null;
  description?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Response Shapes ───────────────────────────────────────────

export interface BrandsListResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: Brand[];               // flat array – matches your categories style
}

export interface BrandSingleResponse {
  success: boolean;
  message: string;
  data: Brand;
}

export interface BrandStatusUpdateResponse {
  success: boolean;
  message: string;
  data: {
    brand: Brand;
    count: number;
  };
}

export interface BulkReviewResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    count: number;
  };
}

// ── Input Types ───────────────────────────────────────────────

export interface BrandCreateInput {
  name: string;
}

export interface BrandUpdateInput {
  name?: string;
}

// ── RTK Query Definition ──────────────────────────────────────

const brandsApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Get all brands
    getAllBrands: builder.query<BrandsListResponse, void>({
      query: () => "/brands",
      providesTags: ["Brand"],
    }),

    // Get single brand
    getBrandById: builder.query<BrandSingleResponse, string>({
      query: (id) => `/brands/${id}`,
      providesTags: (result, error, id) => [{ type: "Brand", id }],
    }),

    // Create brand
    createBrand: builder.mutation<BrandSingleResponse, BrandCreateInput>({
      query: (body) => ({
        url: "/brands",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Brand"],
    }),

    // Update brand
    updateBrand: builder.mutation<
      BrandSingleResponse,
      { id: string; data: BrandUpdateInput }
    >({
      query: ({ id, data }) => ({
        url: `/brands/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Brand"],
    }),

    // Toggle brand status
    toggleBrandStatus: builder.mutation<
      BrandStatusUpdateResponse,
      { id: string; isActive: boolean }
    >({
      query: ({ id, isActive }) => ({
        url: `/products/brand/${id}/status`,
        method: "PATCH",
        body: { isActive },
      }),
      async onQueryStarted({ id, isActive }, { dispatch, queryFulfilled }) {
        // Optimistic update
        const patchResult = dispatch(
          brandsApi.util.updateQueryData("getAllBrands", undefined, (draft) => {
            const brand = draft.data.find((b) => b.id === id);
            if (brand) {
              brand.isActive = isActive;
            }
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: ["Brand"],
    }),

    // Delete brand
    deleteBrand: builder.mutation<BrandSingleResponse, string>({
      query: (id) => ({
        url: `/brands/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Brand"],
    }),

    // Bulk review brand
    bulkReviewBrand: builder.mutation<
      BulkReviewResponse,
      { id: string; rating: number; comment: string }
    >({
      query: ({ id, rating, comment }) => ({
        url: `/brands/${id}/bulk-review`,
        method: "POST",
        body: { rating, comment },
      }),
    }),
  }),
});

export const {
  useGetAllBrandsQuery,
  useGetBrandByIdQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useToggleBrandStatusMutation,
  useDeleteBrandMutation,
  useBulkReviewBrandMutation,
} = brandsApi;