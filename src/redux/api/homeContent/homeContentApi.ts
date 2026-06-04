import baseApi from "../baseApi";

export type HomeContent = {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

export type HomeBrand = {
  id: string;
  logo: string;
  createdAt: string;
  updatedAt: string;
};

export type HomeContentResponse = {
  success: boolean;
  message: string;
  statusCode: number;
  data: HomeContent;
};

export type HomeContentsResponse = {
  success: boolean;
  message: string;
  statusCode: number;
  data: HomeContent[];
};

export type HomeBrandResponse = {
  success: boolean;
  message: string;
  statusCode: number;
  data: HomeBrand;
};

export type HomeBrandsResponse = {
  success: boolean;
  message: string;
  statusCode: number;
  data: HomeBrand[];
};

const homeContentApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getHomeContent: builder.query<HomeContentsResponse, void>({
      query: () => ({
        url: "/home-content",
        method: "GET",
      }),
      providesTags: ["HomeContent"],
    }),
    getHomeContentById: builder.query<HomeContentResponse, string>({
      query: (id) => ({
        url: `/home-content/${id}`,
        method: "GET",
      }),
      providesTags: ["HomeContent"],
    }),
    createHomeContent: builder.mutation<HomeContentResponse, { content: string }>({
      query: (body) => ({
        url: "/home-content",
        method: "POST",
        body,
      }),
      invalidatesTags: ["HomeContent"],
    }),
    updateHomeContent: builder.mutation<
      HomeContentResponse,
      { id: string; data: { content: string } }
    >({
      query: ({ id, data }) => ({
        url: `/home-content/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["HomeContent"],
    }),
    deleteHomeContent: builder.mutation<HomeContentResponse, string>({
      query: (id) => ({
        url: `/home-content/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["HomeContent"],
    }),

    // Brands
    getHomeBrands: builder.query<HomeBrandsResponse, void>({
      query: () => ({
        url: "/home-content/brand",
        method: "GET",
      }),
      providesTags: ["HomeBrand"],
    }),
    createHomeBrand: builder.mutation<HomeBrandResponse, FormData>({
      query: (body) => ({
        url: "/home-content/brand",
        method: "POST",
        body,
      }),
      invalidatesTags: ["HomeBrand"],
    }),
    deleteHomeBrand: builder.mutation<HomeBrandResponse, string>({
      query: (id) => ({
        url: `/home-content/brand/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["HomeBrand"],
    }),
  }),
});

export const {
  useGetHomeContentQuery,
  useGetHomeContentByIdQuery,
  useCreateHomeContentMutation,
  useUpdateHomeContentMutation,
  useDeleteHomeContentMutation,
  useGetHomeBrandsQuery,
  useCreateHomeBrandMutation,
  useDeleteHomeBrandMutation,
} = homeContentApi;
