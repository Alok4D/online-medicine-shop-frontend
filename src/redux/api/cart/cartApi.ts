import baseApi from "../baseApi";

// Cart Item Interface
export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  image: string;
  category: string;
  price: number;
  quantity: number;
  itemTotal: number;
}

// Cart Summary Interface
export interface CartSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

// Cart Response Interface
export interface CartResponse {
  items: CartItem[];
  summary: CartSummary;
}

// Add to Cart Request
export interface AddToCartRequest {
  productId: string;
  quantity: number;
}

// Add to Cart Response
export interface AddToCartResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: CartResponse;
}

// Get Cart Response
export interface GetCartResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: CartResponse;
}

// Update Cart Item Request
export interface UpdateCartItemRequest {
  cartItemId: string;
  quantity: number;
}

// Update Cart Item Response
export interface UpdateCartItemResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: CartResponse;
}

// Merge Cart Request
export interface MergeCartRequest {
  items: {
    productId: string;
    quantity: number;
  }[];
}


const cartApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Add product to cart
    addToCart: builder.mutation<AddToCartResponse, AddToCartRequest>({
      query: (body) => ({
        url: "/carts/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),

    // Get cart items
    getCart: builder.query<GetCartResponse, void>({
      query: () => ({
        url: "/carts/my-cart",
        method: "GET",
      }),
      providesTags: ["Cart"],
    }),

    // Update cart item quantity
    updateCartItem: builder.mutation<UpdateCartItemResponse, UpdateCartItemRequest>({
      query: ({ cartItemId, quantity }) => ({
        url: `/carts/item/${cartItemId}`,
        method: "PATCH",
        body: { quantity },
      }),
      invalidatesTags: ["Cart"],
    }),

    // Remove cart item
    removeCartItem: builder.mutation<GetCartResponse, string>({
      query: (cartItemId) => ({
        url: `/carts/item/${cartItemId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),

    // Merge guest cart with user cart
    mergeCart: builder.mutation<GetCartResponse, MergeCartRequest>({
      query: (body) => ({
        url: "/carts/merge",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),

  }),
});

export const {
  useAddToCartMutation,
  useGetCartQuery,
  useUpdateCartItemMutation,
  useRemoveCartItemMutation,
  useMergeCartMutation,
} = cartApi;
