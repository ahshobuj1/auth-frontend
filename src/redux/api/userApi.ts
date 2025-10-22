import {baseApi} from './base.api';

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyProfile: builder.query({
      query: () => {
        // console.log('from base api , payload =>', args);
        return {
          url: '/users/me',
          method: 'get',
        };
      },
    }),
  }),
});

export const {useGetMyProfileQuery} = userApi;
