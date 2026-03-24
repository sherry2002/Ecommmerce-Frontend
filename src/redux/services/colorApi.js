import {baseApi} from '../../lib/axios';
import { setColorState } from '../slice/colorSlice';

export const colorApi = baseApi.injectEndpoints({
  reducerPath: 'colorApi',
  tagTypes: ['Colors'], // For cache invalidation
  endpoints: (builder) => ({
    fetchAllColor: builder.query({
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const response = await baseQuery({ url: '/api/color/getAllColors', method: 'GET' }, api, extraOptions);
          if(response.error){
            return  {error: response.error}
          }
          api.dispatch(setColorState(response.data));
          return { data: response.data };
        }catch (error) {
          console.error("Failed to fetch color:", error);
        }
      },
    }),
    createColor: builder.mutation({
      invalidatesTags: ['Colors'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const color = api.getState().color.value;
          const response = await baseQuery({ url: '/api/color/new-color', method: 'POST', body: args, }, api, extraOptions);
          // Set the state with fetched variations
          if(response.error){
            return  {error: response.error}
          }
          const result = [{...color.colorPagination, data:[...color.colorPagination.data,response.data]}, [...color.colors,response.data]];
          api.dispatch(setColorState(result));
          return { data: response.data };
        } catch (error) {
          console.error("Failed to fetch color:", error);
        }
      },
    }),
    updateColor: builder.mutation({
      invalidatesTags: ['Colors'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const { id, ...data } = args;
          const response = await baseQuery({ url: `/api/color/update-color/${id}`, method: 'PATCH', body: data, }, api, extraOptions);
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
    deleteColor: builder.mutation({
      invalidatesTags: ['Colors'],
      queryFn: async (args, api, extraOptions,baseQuery) => {
        try {
          const { id } = args;
          const response = await baseQuery({ url: `/api/color/delete-color/${id}`, method: 'DELETE' }, api, extraOptions);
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
  useLazyFetchAllColorQuery,
  useCreateColorMutation,
  useUpdateColorMutation,
  useDeleteColorMutation,
} = colorApi;
