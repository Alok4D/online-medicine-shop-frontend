/* eslint-disable @typescript-eslint/no-explicit-any */

import baseApi from "../baseApi";

// Banner Types
export type Banner = {
  id: string;
  image: string;
  tag: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type BannersApiResponse = {
  success: boolean;
  message: string;
  statusCode: number;
  data: Banner[];
};

export type BannerResponse = {
  success: boolean;
  message: string;
  statusCode: number;
  data: Banner;
};

export type BannerCreateInput = {
  file: string; // URL from cloudinary
  tag: string;
};

export type BannerUpdateInput = {
  file?: string;
  tag?: string;
};

export type ToggleBannerInput = {
  isActive: boolean;
};

// Banners API
const bannersApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Get all banners
    getAllBanners: builder.query<BannersApiResponse, void>({
      query: () => ({
        url: "/banners",
        method: "GET",
      }),
      providesTags: ["Banner"],
    }),

    // Get single banner by ID
    getBannerById: builder.query<BannerResponse, string>({
      query: (id) => ({
        url: `/banners/${id}`,
        method: "GET",
      }),
      providesTags: ["Banner"],
    }),

    // Create new banner
    createBanner: builder.mutation<BannerResponse, FormData>({
      query: (body) => ({
        url: "/banners",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Banner"],
    }),

    // Update banner
    updateBanner: builder.mutation<
      BannerResponse,
      { id: string; data: BannerUpdateInput }
    >({
      query: ({ id, data }) => ({
        url: `/banners/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Banner"],
    }),

    // Toggle banner active/inactive status
    toggleBanner: builder.mutation<BannerResponse, string>({
      query: (id) => ({
        url: `/banners/toggle/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Banner"],
    }),

    // Delete banner
    deleteBanner: builder.mutation<BannerResponse, string>({
      query: (id) => ({
        url: `/banners/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Banner"],
    }),
  }),
});

export const {
  useGetAllBannersQuery,
  useGetBannerByIdQuery,
  useCreateBannerMutation,
  useUpdateBannerMutation,
  useToggleBannerMutation,
  useDeleteBannerMutation,
} = bannersApi;