import {baseApi} from '../../lib/axios';
import { setCategoryState } from '../slice/categorySlice';

export const categoryApi = baseApi.injectEndpoints({
  reducerPath: 'categoryApi',
  tagTypes: ['Category'], // For cache invalidation
  endpoints: (builder) => ({
    fetchAllCategory: builder.query({
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const response = await baseQuery({ url: '/api/category/getAllCategory', method: 'GET' }, api, extraOptions);
          if(response.error){
            return  {error: response.error}
          }
          api.dispatch(setCategoryState(response.data));
          return { data: response.data };
        }catch (error) {
          console.error("Failed to fetch category:", error);
        }
      },
    }),
    createCategory: builder.mutation({
      invalidatesTags: ['Category'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const category = api.getState().category.value;
          const response = await baseQuery({ url: '/api/category/new-category', method: 'POST', body: args, }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          const result = [{...category.categoryPagination, data:[...category.categoryPagination.data,response.data]}, [...category.category,response.data]];
          api.dispatch(setCategoryState(result));
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch variations:", error);
        }
      },
    }),
    updateCategory: builder.mutation({
        invalidatesTags: ['Category'],
        queryFn: async (args, api, extraOptions,baseQuery) => {
          try {
            const { id, ...data } = args;
            const response = await baseQuery({ url: `/api/category/update-category/${id}`, method: 'PATCH', body: data, }, api, extraOptions);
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
    deleteCategory: builder.mutation({
      invalidatesTags: ['Category'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const { id } = args;
          const response = await baseQuery({ url: `/api/category/delete-category/${id}`, method: 'DELETE' }, api, extraOptions);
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
  useLazyFetchAllCategoryQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;
