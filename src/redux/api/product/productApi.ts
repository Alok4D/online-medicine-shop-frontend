import baseApi from "../baseApi";

// Types based on API response
export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Brand {
    id: string;
    name: string;
    slug: string;
    logo: string | null;
    description: string | null;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ProductData {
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
    multipleImages?: string[];
    tags: string[];
    categoryId: string;
    brandId: string;
    soldCount: number;
    createdAt: string;
    updatedAt: string;
    isFeatured: boolean;
    isBestSellingProduct: boolean;
    isRxRequired: boolean;
    category?: Category;
    brand?: Brand;
    reviews?: {
        id: string;
        rating: number;
        comment: string;
        createdAt: string;
    }[];
    _count?: {
        reviews: number;
    };
}

export interface ProductsListResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: ProductData[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
}

export interface SingleProductResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: ProductData;
}

export interface BestSellingProductsResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: {
        data: ProductData[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPage: number;
        };
    };
}

export interface FeaturedProductsResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: {
        data: ProductData[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPage: number;
        };
    };
}

export interface CreateProductResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: ProductData;
}

export interface UpdateProductResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: ProductData;
}

export interface DeleteProductResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: ProductData;
}

export interface GetProductsParams {
    searchTerm?: string;
    categoryId?: string;
    brandId?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    limit?: number;
}

export interface CreateProductData {
    name: string;
    description: string;
    price: number;
    discountPrice: number;
    stock: number;
    images?: string;
    multipleImages?: string[];
    tags?: string[];
    categoryId: string;
    brandId: string;
    specifications?: string;
    isFeatured?: boolean;
    isBestSellingProduct?: boolean;
    isRxRequired?: boolean;
}

export interface UpdateProductData {
    name?: string;
    description?: string;
    price?: number;
    discountPrice?: number;
    stock?: number;
    images?: string;
    tags?: string[];
    categoryId?: string;
    brandId?: string;
    specifications?: string;
    isFeatured?: boolean;
    isBestSellingProduct?: boolean;
    isRxRequired?: boolean;
}

const productApi = baseApi.injectEndpoints({
    overrideExisting: true,
    endpoints: (builder) => ({
        // Get all products with filters
        getProducts: builder.query<
            ProductsListResponse,
            GetProductsParams | void
        >({
            query: (params) => {
                const queryParams = new URLSearchParams();
                if (params?.searchTerm) {
                    queryParams.append("searchTerm", params.searchTerm);
                }
                if (params?.categoryId) {
                    queryParams.append("categoryId", params.categoryId);
                }
                if (params?.brandId) {
                    queryParams.append("brandId", params.brandId);
                }
                if (params?.minPrice !== undefined) {
                    queryParams.append("minPrice", params.minPrice.toString());
                }
                if (params?.maxPrice !== undefined) {
                    queryParams.append("maxPrice", params.maxPrice.toString());
                }
                if (params?.inStock !== undefined) {
                    queryParams.append("inStock", params.inStock.toString());
                }
                if (params?.sortBy) {
                    queryParams.append("sortBy", params.sortBy);
                }
                if (params?.sortOrder) {
                    queryParams.append("sortOrder", params.sortOrder);
                }
                if (params?.page) {
                    queryParams.append("page", params.page.toString());
                }
                if (params?.limit) {
                    queryParams.append("limit", params.limit.toString());
                }
                const queryString = queryParams.toString();
                return {
                    url: `/products${queryString ? `?${queryString}` : ""}`,
                    method: "GET",
                };
            },
            providesTags: ["Product"],
        }),

        // Get single product by ID
        getProductById: builder.query<SingleProductResponse, string>({
            query: (id) => ({
                url: `/products/${id}`,
                method: "GET",
            }),
            providesTags: (result, error, id) => [{ type: "Product", id }],
        }),

        // Create product with form-data (image upload)
        createProduct: builder.mutation<
            CreateProductResponse,
            { data: CreateProductData; images?: File[] }
        >({
            query: ({ data, images }) => {
                const formData = new FormData();
                formData.append("data", JSON.stringify(data));
                if (images && images.length > 0) {
                    images.forEach((image) => {
                        formData.append("image", image);
                    });
                }
                return {
                    url: "/products",
                    method: "POST",
                    body: formData,
                };
            },
            invalidatesTags: ["Product"],
        }),

        // Update product
        updateProduct: builder.mutation<
            UpdateProductResponse,
            { id: string; data: UpdateProductData; images?: File[] }
        >({
            query: ({ id, data, images }) => {
                const formData = new FormData();
                formData.append("data", JSON.stringify(data));
                if (images && images.length > 0) {
                    images.forEach((image) => {
                        formData.append("image", image);
                    });
                }
                return {
                    url: `/products/${id}`,
                    method: "PATCH",
                    body: formData,
                };
            },
            invalidatesTags: (result, error, { id }) => [
                { type: "Product", id },
                "Product",
            ],
        }),

        // Delete product
        deleteProduct: builder.mutation<DeleteProductResponse, string>({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Product"],
        }),

        // Get Best Selling Products
        getBestSellingProducts: builder.query<
            BestSellingProductsResponse,
            void
        >({
            query: () => ({
                url: "/products/best-selling",
                method: "GET",
            }),
            providesTags: ["Product"],
        }),

        // Get Featured Products
        getFeaturedProducts: builder.query<FeaturedProductsResponse, void>({
            query: () => ({
                url: "/products/featured",
                method: "GET",
            }),
            providesTags: ["Product"],
        }),

        // Generate AI Description
        generateAIDescription: builder.mutation<{ data: { description: string } }, { prompt: string }>({
            query: (body) => ({
                url: "/products/ai/description",
                method: "POST",
                body,
            }),
        }),

        // Generate AI Specifications
        generateAISpecifications: builder.mutation<{ data: { specifications: string } }, { prompt: string }>({
            query: (body) => ({
                url: "/products/ai/specifications",
                method: "POST",
                body,
            }),
        }),

        // Update Category Price (Discount)
        updateCategoryPrice: builder.mutation<{ 
            statusCode: number; 
            success: boolean; 
            message: string; 
            data: { count: number } 
        }, { 
            categoryId: string; 
            percentage: number; 
            validFrom: string; 
            validTo: string; 
        }>({
            query: (body) => ({
                url: "/products/category-price-update",
                method: "PATCH",
                body,
            }),
            invalidatesTags: ["Product"],
        }),
    }),
});

export const {
    useGetProductsQuery,
    useGetProductByIdQuery,
    useCreateProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
    useGetBestSellingProductsQuery,
    useGetFeaturedProductsQuery,
    useGenerateAIDescriptionMutation,
    useGenerateAISpecificationsMutation,
    useUpdateCategoryPriceMutation,
} = productApi;
