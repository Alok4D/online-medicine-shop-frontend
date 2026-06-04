/* eslint-disable @typescript-eslint/no-explicit-any */

import baseApi from "../baseApi";

// FAQ Types
export type FAQ = {
  id: string;
  question: string;
  answer: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type FAQsApiResponse = {
  success: boolean;
  message: string;
  statusCode: number;
  data: FAQ[];
};

export type FAQResponse = {
  success: boolean;
  message: string;
  statusCode: number;
  data: FAQ;
};

export type FAQCreateInput = {
  question: string;
  answer: string;
};

export type FAQUpdateInput = {
  question?: string;
  answer?: string;
};

// FAQs API
const faqsApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Get all FAQs
    getAllFAQs: builder.query<FAQsApiResponse, void>({
      query: () => ({
        url: "/faqs",
        method: "GET",
      }),
      providesTags: ["FAQ"],
    }),

    // Get single FAQ by ID
    getFAQById: builder.query<FAQResponse, string>({
      query: (id) => ({
        url: `/faqs/${id}`,
        method: "GET",
      }),
      providesTags: ["FAQ"],
    }),

    // Create new FAQ
    createFAQ: builder.mutation<FAQResponse, FAQCreateInput>({
      query: (body) => ({
        url: "/faqs",
        method: "POST",
        body,
      }),
      invalidatesTags: ["FAQ"],
    }),

    // Update FAQ
    updateFAQ: builder.mutation<FAQResponse, { id: string; data: FAQUpdateInput }>({
      query: ({ id, data }) => ({
        url: `/faqs/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["FAQ"],
    }),

    // Toggle FAQ active/inactive status
    toggleFAQ: builder.mutation<FAQResponse, { id: string; isActive: boolean }>({
      query: ({ id, isActive }) => ({
        url: `/faqs/${id}/toggle`,
        method: "PATCH",
        body: { isActive },
      }),
      invalidatesTags: ["FAQ"],
    }),

    // Delete FAQ
    deleteFAQ: builder.mutation<FAQResponse, string>({
      query: (id) => ({
        url: `/faqs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["FAQ"],
    }),
    
  }),
});

export const {
  useGetAllFAQsQuery,
  useGetFAQByIdQuery,
  useCreateFAQMutation,
  useUpdateFAQMutation,
  useToggleFAQMutation,
  useDeleteFAQMutation,
} = faqsApi;