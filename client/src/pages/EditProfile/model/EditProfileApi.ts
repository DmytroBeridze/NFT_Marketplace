// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Profile } from './types';
import { useLocalStorage } from '../../../shared/lib/hooks';

// Define a service using a base URL and expected endpoints
export const editProfilenApi = createApi({
  reducerPath: 'editProfilenApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:3002/api',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');

      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    setProfile: builder.mutation<Profile, Profile>({
      query: (patch) => ({
        url: `/profile/change`,
        method: 'PATCH',
        body: patch,
      }),
    }),
  }),
});

export const { useSetProfileMutation } = editProfilenApi;
