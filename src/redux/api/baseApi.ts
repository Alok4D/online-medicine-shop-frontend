



import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_API_URL}`,
    credentials: "include",
    prepareHeaders: (headers) => {
      const accessToken = Cookies.get("accessToken");
      if (accessToken) {
        headers.set("Authorization", accessToken);
      }
      return headers;
    },
  }),
  endpoints: () => ({}),
  tagTypes: [
    "User",
    "Plan",
    "Payment",
    "Project",
    "Dashboard",
    "Settings",
    "Product",
    "Order",
    "Cart",
    "Category",
    "Brand",
    "Banner",
    "ProductBanner",
    "FAQ",
    "Review",
    "HomeContent",
    "HomeBrand",
    "Testimonial",
    "Shipping",
  ],
});

export default baseApi;