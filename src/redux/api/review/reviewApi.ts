import { baseApi } from "../baseApi";

const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getReviews: builder.query({
      query: (productId: string) => ({
        url: `/reviews/${productId}`,
        method: "GET",
      }),
      providesTags: ["Review"],
    }),
    addReview: builder.mutation({
      query: ({ productId, data }: { productId: string; data: { rating: number; comment: string } }) => ({
        url: `/reviews/${productId}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Review"],
    }),
  }),
});

export const { useGetReviewsQuery, useAddReviewMutation } = reviewApi;
