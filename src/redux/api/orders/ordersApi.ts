import baseApi from "../baseApi";

// API Response Types
export interface OrderItemResponse {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  product: {
    id: string;
    name: string;
    slug: string;
    sku: string;
    description: string;
    specifications: string | null;
    price: number;
    discountPrice: number | null;
    stock: number;
    isInStock: boolean;
    isActive: boolean;
    images: string;
    tags: string[];
    categoryId: string;
    brandId: string;
    soldCount: number;
    createdAt: string;
    updatedAt: string;
  };
}

export interface AddressResponse {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  userId: string;
  createdAt: string;
}

export interface OrderResponse {
  id: string;
  userId: string;
  ordersNumber: string;
  addressId: string;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELED";
  createdAt: string;
  updatedAt: string;
  items: OrderItemResponse[];
  address: AddressResponse;
}

export interface OrdersApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: OrderResponse[];
}

export interface IBaseOrderSingleResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: OrderResponse;
}

export interface GetOrdersParams {
  page?: number;
  limit?: number;
  status?: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELED" | "" | undefined;
  search?: string;
  paymentStatus?: string;
}

// Checkout Cart Request
export interface CheckoutCartRequest {
  address: {
    fullName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  couponCode?: string;
  paymentMethod?: string;
}

// Checkout Cart Response
export interface CheckoutCartResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    orderId: string;
    ordersNumber: string;
    status: string;
    user: string;
    payment: {
      approveLink: string;
      paymentId: string;
    };
    address: {
      id: string;
      fullName: string;
      email: string;
      phone: string;
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
      userId: string;
      createdAt: string;
    };
    summary: {
      subtotal: number;
      discount: number;
      tax: number;
      shipping: number;
      total: number;
    };
    items: Array<{
      productId: string;
      name: string;
      image: string;
      quantity: number;
      unitPrice: number;
      itemTotal: number;
    }>;
  };
}

// Confirm PayPal Order Request
export interface ConfirmOrderRequest {
  paymentId: string;
}

// Confirm PayPal Order Response
export interface ConfirmOrderResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    success: boolean;
    orderId: string;
    orderStatus: string;
    payment: {
      paymentId: string;
      status: string;
      amount: number;
      method: string;
      paypalStatus: string;
    };
  };
}

const ordersApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getOrders: builder.query<OrdersApiResponse, GetOrdersParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        
        if (params.page) queryParams.append("page", params.page.toString());
        if (params.limit) queryParams.append("limit", params.limit.toString());
        if (params.status && params.status.length > 0) {
          queryParams.append("status", params.status);
        }
        if (params.search && params.search.trim() !== "") {
          queryParams.append("search", params.search);
        }
        if (params.paymentStatus && params.paymentStatus !== "") {
          queryParams.append("paymentStatus", params.paymentStatus);
        }

        const queryString = queryParams.toString();
        return {
          url: `/orders${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["Order"],
    }),
    getOrderById: builder.query<IBaseOrderSingleResponse, string>({
      query: (id) => ({
        url: `/orders/my-order/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Order" as const, id }],
    }),
    updateOrderStatus: builder.mutation<IBaseOrderSingleResponse, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/orders/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (result, error, { id }) => [
        "Order",
        { type: "Order" as const, id },
        "Dashboard"
      ],
    }),
    getMyOrders: builder.query<OrdersApiResponse, void>({
      query: () => ({
        url: "/orders/my-orders",
        method: "GET",
      }),
      providesTags: ["Order"],
    }),
    checkoutCart: builder.mutation<CheckoutCartResponse, CheckoutCartRequest>({
      query: (body) => ({
        url: "/orders/checkout/cart",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Order", "Cart"],
    }),
    confirmOrder: builder.mutation<ConfirmOrderResponse, ConfirmOrderRequest>({
      query: (body) => ({
        url: "/orders/confirm",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Order", "Cart"],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
  useGetMyOrdersQuery,
  useCheckoutCartMutation,
  useConfirmOrderMutation,
} = ordersApi;
