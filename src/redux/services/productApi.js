import {baseApi} from '../../lib/axios';
import { setProductState, setProductsByCategory } from '../slice/productSlice';

export const productsApi = baseApi.injectEndpoints({
  reducerPath: 'productApi',
  tagTypes: ['Products'], // For cache invalidation
  endpoints: (builder) => ({
    fetchProductByCategory: builder.query({
      invalidatesTags: ['Products,Category'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const response = await baseQuery({ url: `/api/products/categoryByProduct`, method: 'GET' }, api, extraOptions);
          // Set the state with fetched product
          if(response.error){
            return  {error: response.error}
          }
          api.dispatch(setProductsByCategory(response.data));
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch product:", error);
        }
      },
    }),
    fetchAllProduct: builder.query({
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const response = await baseQuery({ url: '/api/products/getAllProducts', method: 'GET' }, api, extraOptions);
          if(response.error){
            return  {error: response.error}
          }
          api.dispatch(setProductState(response.data));
          return { data: response.data };
        }catch (error) {
          console.error("Failed to fetch product:", error);
        }
      },
    }),
    createProduct: builder.mutation({
      invalidatesTags: ['Products'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const product = api.getState().product.value;
          const response = await baseQuery({ url: '/api/products/new-product', method: 'POST', body: args, }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          const result = [{...product.productPagination, data:[...product.productPagination.data,response.data]}, [...product.Products,response.data]];
          api.dispatch(setProductState(result));
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch prodcut:", error);
        }
      },
    }),
    updateProduct: builder.mutation({
      invalidatesTags: ['Products'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const { id, ...data } = args;
          const response = await baseQuery({ url: `/api/products/update-product/${id}`, method: 'PATCH', body: data, }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch variations:", error);
        }
      },
    }),
    deleteProduct: builder.mutation({
      invalidatesTags: ['Products'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const { id } = args;
          const response = await baseQuery({ url: `/api/products/delete-product/${id}`, method: 'DELETE' }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch variations:", error);
        }
      },
    }),
  }),
});

export const {
  useLazyFetchProductByCategoryQuery,
  useLazyFetchAllProductQuery,
  useFetchProductsByCategoryQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;

