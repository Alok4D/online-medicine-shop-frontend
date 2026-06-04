import { ITestimonialResponse, ITestimonialsResponse } from "@/types/global";
import baseApi from "../baseApi";

export const testimonialApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createTestimonial: builder.mutation<ITestimonialResponse, FormData>({
      query: (data) => ({
        url: "/testimonials/create-testimonial",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Testimonial"],
    }),
    getAllTestimonials: builder.query<ITestimonialsResponse, void>({
      query: () => ({
        url: "/testimonials/get-all",
        method: "GET",
      }),
      providesTags: ["Testimonial"],
    }),
    deleteTestimonial: builder.mutation<ITestimonialResponse, string>({
      query: (id) => ({
        url: `/testimonials/delete-testimonial/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Testimonial"],
    }),
  }),
});

export const {
  useCreateTestimonialMutation,
  useGetAllTestimonialsQuery,
  useDeleteTestimonialMutation,
} = testimonialApi;
