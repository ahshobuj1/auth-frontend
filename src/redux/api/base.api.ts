import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import type {RootState} from '../store';

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_BASE_URL}`,
    credentials: 'include',
    prepareHeaders: (headers, {getState}) => {
      const token = (getState() as RootState).auth.token;
      // console.log('state=>', token, getState());
      if (token) {
        headers.set('authorization', `${token}`);
      }

      return headers;
    },
  }),
  endpoints: () => ({}),
});
