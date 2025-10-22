import {baseApi} from '../../api/base.api';

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    registerAccount: builder.mutation({
      query: (args) => {
        // console.log('from base api , payload =>', args);
        return {
          url: '/auth/register',
          method: 'POST',
          body: args,
        };
      },
    }),

    activateUser: builder.mutation({
      query: (args) => {
        // console.log('from base api , payload =>', args);
        return {
          url: '/auth/activate-user',
          method: 'POST',
          body: args,
        };
      },
    }),

    socialLogin: builder.mutation({
      query: (args) => {
        // console.log('from base api , payload =>', args);
        return {
          url: '/auth/social-login',
          method: 'POST',
          body: args,
        };
      },
    }),

    login: builder.mutation({
      query: (args) => {
        // console.log('from base api , payload =>', args);
        return {
          url: '/auth/login',
          method: 'POST',
          body: args,
        };
      },
    }),

    changePassword: builder.mutation({
      query: (args) => {
        // console.log('from base api , payload =>', args);
        return {
          url: '/auth/change-password',
          method: 'POST',
          body: args,
        };
      },
    }),

    forgotPassword: builder.mutation({
      query: (args) => {
        // console.log('from base api , payload =>', args);
        return {
          url: '/auth/forgot-password',
          method: 'POST',
          body: args,
        };
      },
    }),

    resetPassword: builder.mutation({
      query: (args) => {
        // console.log('from base api , payload =>', args);
        return {
          url: '/auth/reset-password',
          method: 'POST',
          body: args,
        };
      },
    }),
  }),
});

export const {
  useRegisterAccountMutation,
  useActivateUserMutation,
  useSocialLoginMutation,
  useLoginMutation,
  useChangePasswordMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
