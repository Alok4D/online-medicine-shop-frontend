import baseApi from "../baseApi";

// Types based on API response
export interface UserData {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN" | "SUPERADMIN";
  profilePicture: string | null;
  phone: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UsersListResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    meta: {
      page: number;
      limit: number;
      total: number;
      totalPage: number;
    };
    data: UserData[];
  };
}

export interface SingleUserResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: UserData;
}

export interface DeleteUserResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: UserData;
}

export interface UpdateUserRoleRequest {
  role: "USER" | "ADMIN" | "SUPERADMIN";
}

export interface UpdateUserRoleResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: UserData;
}

export interface GetUsersParams {
  page?: number;
  limit?: number;
}

const userApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Get all users with pagination
    getUsers: builder.query<UsersListResponse, GetUsersParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.page) {
          queryParams.append("page", params.page.toString());
        }
        if (params?.limit) {
          queryParams.append("limit", params.limit.toString());
        }
        const queryString = queryParams.toString();
        return {
          url: `/users${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["User"],
    }),

    // Get single user by ID
    getUserById: builder.query<SingleUserResponse, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "User", id }],
    }),

    // Delete user
    deleteUser: builder.mutation<DeleteUserResponse, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),

    // Update user role
    updateUserRole: builder.mutation<
      UpdateUserRoleResponse,
      { userId: string; role: UpdateUserRoleRequest["role"] }
    >({
      query: ({ userId, role }) => ({
        url: `/users/role/${userId}`,
        method: "PATCH",
        body: { role },
      }),
      invalidatesTags: (result, error, { userId }) => [
        "User",
        { type: "User", id: userId },
      ],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useDeleteUserMutation,
  useUpdateUserRoleMutation,
} = userApi;
