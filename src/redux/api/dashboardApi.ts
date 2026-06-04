import { baseApi } from "./baseApi";

// Dashboard API Response Types
interface IDashboardStatsResponse {
  success: boolean;
  message: string;
  data: {
    totalOrders: number;
    totalRevenue: number;
    totalProducts: number;
    totalUsers: number;
    pendingOrders: number;
  };
}

interface ISalesAnalyticsResponse {
  success: boolean;
  message: string;
  data: {
    labels: string[];
    values: number[];
  };
}

interface IRecentActivityResponse {
  success: boolean;
  message: string;
  data: {
    id?: string;
    type: string;
    message?: string;
    description?: string;
    time?: string;
    timestamp?: string;
  }[];
}

const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query<IDashboardStatsResponse, void>({
      query: () => ({
        url: "/dashboard",
        method: "GET",
      }),
      providesTags: ["Dashboard"],
    }),

    getSalesAnalytics: builder.query<ISalesAnalyticsResponse, string>({
      query: (range) => ({
        url: `/dashboard/sales-analytics?range=${range}`,
        method: "GET",
      }),
      providesTags: ["Dashboard"],
    }),

    getRecentActivities: builder.query<IRecentActivityResponse, void>({
      query: () => ({
        url: "/dashboard/recent-activities",
        method: "GET",
      }),
      providesTags: ["Dashboard"],
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetSalesAnalyticsQuery,
  useGetRecentActivitiesQuery,
} = dashboardApi;
