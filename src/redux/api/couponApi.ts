import { baseApi } from "./baseApi";
import {
  IAllCouponsResponse,
  ICouponResponse,
  ICreateCouponPayload,
} from "../../types/global";

const couponApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCoupons: builder.query<IAllCouponsResponse, void>({
      query: () => ({
        url: "/coupon",
        method: "GET",
      }),
      providesTags: ["Order"],
    }),
    createCoupon: builder.mutation<ICouponResponse, ICreateCouponPayload>({
      query: (data) => ({
        url: "/coupon",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Order"],
    }),
    updateCouponStatus: builder.mutation<ICouponResponse, { id: string; data: Partial<ICreateCouponPayload> }>({
      query: ({ id, data }) => ({
        url: `/coupon/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Order"],
    }),
    deleteCoupon: builder.mutation<ICouponResponse, string>({
      query: (id) => ({
        url: `/coupon/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useGetCouponsQuery,
  useCreateCouponMutation,
  useUpdateCouponStatusMutation,
  useDeleteCouponMutation,
} = couponApi;
