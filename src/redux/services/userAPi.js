import { createApi } from '@reduxjs/toolkit/query/react';
import {axiosReq} from '../../lib/axios';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: async ({ url, method = 'GET', body }) => {
    try {
      const response = await axiosReq({
        url: `/api${url}`, 
        method, 
        data: body,
      });
      return { data: response.data };
    } catch (error) {
      return {
        error: {
          status: error.response?.status || 500,
          data: error.response?.data || error.message,
        },
      };
    }
  },
  endpoints: (builder) => ({
    signup: builder.mutation({
      query: (userData) => ({
        url: '/auth/signup',
        method: 'POST',
        body: userData,
      }),
    }),
    login: builder.mutation({
      query: (formData) => ({
        url: '/auth/login',
        method: 'POST',
        body: formData,
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
    }),
    checkAuth: builder.query({
      query: () => '/auth/profile',
    }),
    refreshToken: builder.mutation({
      query: () => ({
        url: '/auth/refresh-token',
        method: 'POST',
      }),
    }),
  }),
});

export const {
  useSignupMutation,
  useLoginMutation,
  useLogoutMutation,
  useCheckAuthQuery,
  useRefreshTokenMutation,
} = userApi;
