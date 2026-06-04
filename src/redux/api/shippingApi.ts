import { baseApi } from "./baseApi";
import {
  IAllShippingsResponse,
  ICreateShippingPayload,
  IShippingResponse,
} from "../../types/global";

const shippingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getShippings: builder.query<IAllShippingsResponse, void>({
      query: () => ({
        url: "/shippings",
        method: "GET",
      }),
      providesTags: ["Shipping"],
    }),
    createShipping: builder.mutation<IShippingResponse, ICreateShippingPayload>({
      query: (data) => ({
        url: "/shippings/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Shipping"],
    }),
    updateShipping: builder.mutation<IShippingResponse, { id: string; data: Partial<ICreateShippingPayload> }>({
      query: ({ id, data }) => ({
        url: `/shippings/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Shipping"],
    }),
    deleteShipping: builder.mutation<IShippingResponse, string>({
      query: (id) => ({
        url: `/shippings/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Shipping"],
    }),
  }),
});

export const {
  useGetShippingsQuery,
  useCreateShippingMutation,
  useUpdateShippingMutation,
  useDeleteShippingMutation,
} = shippingApi;
