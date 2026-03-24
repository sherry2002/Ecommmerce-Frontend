import {customBaseQuery, baseApi} from '../../lib/axios';
import { setVariationState } from '../slice/variationSlice';

export const variationApi = baseApi.injectEndpoints({
  reducerPath: 'variationApi',
  tagTypes: ['Variations'], // For cache invalidation
  endpoints: (builder) => ({
    fetchAllVariation: builder.query({
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const response = await baseQuery({ url: '/api/variation/getAllVariation', method: 'GET' }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          api.dispatch(setVariationState(response.data));
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch variations:", error);
        }
      },
    }),
    createVariation: builder.mutation({
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const variation = api.getState().variation.value;
          const response = await baseQuery({ url: '/api/variation/new-variation', method: 'POST', body: args, }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          const result = [{...variation.variationPagination, data:[...variation.variationPagination.data,response.data]}, [...variation.variations,response.data]];
          api.dispatch(setVariationState(result));
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch variations:", error);
        }
      },
    
      invalidatesTags: ['Variations'],
    }),
    updateVariation: builder.mutation({
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const { id, ...productData } = args;
          const variation = api.getState().variation.value;
          const response = await baseQuery({ url: `/api/variation/update-variation/${id}`, method: 'PATCH', body: productData, }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          const result = [{...variation.variationPagination, data:[...variation.variationPagination.data,response.data]}, [...variation.variations,response.data]];
          api.dispatch(setVariationState(result));
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch variations:", error);
        }
      },
      invalidatesTags: ['Variations'],
    }),
    deleteVariation: builder.mutation({
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const { id } = args;
          const response = await baseQuery({ url: `/api/variation/delete-variation/${id}`, method: 'DELETE' }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch variations:", error);
        }
      },
      invalidatesTags: ['Variations'],
    }),
  }),
});

export const {
  useLazyFetchAllVariationQuery,
  useCreateVariationMutation,
  useUpdateVariationMutation,
  useDeleteVariationMutation,
} = variationApi;
