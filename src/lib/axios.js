import axios from 'axios';
import  { BASE_URL } from '../BaseUrl';
import { encrptSignature } from '../helpers/Function.jsx';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const axiosReq = axios.create({
    baseURL: BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      'x-signature': encrptSignature(BASE_URL),
    },
});

const baseQueryWithHeaders = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    // Example: Get token from the Redux store or local storage
    const token = getState()?.auth?.token || null;

    // Set headers conditionally
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    } else {
      headers.set('Authorization', '');  // Send an empty value if no header
    }

    headers.set('Content-Type', 'application/json');
    headers.set('x-signature', encrptSignature(BASE_URL));
    
    return headers;
  },
});

export const baseApi = createApi({
  baseQuery: baseQueryWithHeaders,
  endpoints: () => ({}),  // Dynamically inject later
});
export const customBaseQuery = async ({ url, method = 'GET', body }) => {
    try {
      const response = await axiosReq({
        url: `/api/variation${url}`,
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
};