/* eslint-disable @typescript-eslint/no-explicit-any */

import baseApi from "../baseApi";

// ── Core Entity ────────────────────────────────────────────────

export interface ProductBanner {
  id: string;
  image: string;
  tag: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Response Shapes ───────────────────────────────────────────

export interface ProductBannersListResponse {
  success: boolean;
  message: string;
  data: ProductBanner[];           // array of banners
}

export interface ProductBannerSingleResponse {
  success: boolean;
  message: string;
  data: ProductBanner;             // single banner object
}


const productBannersApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // GET /v1/product-banners
    getAllProductBanners: builder.query<ProductBannersListResponse, void>({
      query: () => "/product-banners",
      providesTags: ["ProductBanner"],
    }),

    // POST /v1/product-banners  (multipart/form-data: file + tag)
    createProductBanner: builder.mutation<
      ProductBannerSingleResponse,
      FormData
    >({
      query: (formData) => ({
        url: "/product-banners",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["ProductBanner"],
    }),

    // PATCH /v1/product-banners/toggle/:id
    // (appears to take no body or empty body)
    toggleProductBanner: builder.mutation<
      ProductBannerSingleResponse,
      { id: string; isActive: boolean }
    >({
      query: ({ id, isActive }) => ({
        url: `/product-banners/toggle/${id}`,
        method: "PATCH",
        body: { isActive },   // ← uncomment if backend requires empty object
      }),
      invalidatesTags: ["ProductBanner"],
    }),

    // DELETE /v1/product-banners/:id
    deleteProductBanner: builder.mutation<
      ProductBannerSingleResponse,
      string                                 // id
    >({
      query: (id) => ({
        url: `/product-banners/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ProductBanner"],
    }),
  }),
});

export const {
  useGetAllProductBannersQuery,
  useCreateProductBannerMutation,
  useToggleProductBannerMutation,
  useDeleteProductBannerMutation,
} = productBannersApi;