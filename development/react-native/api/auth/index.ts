import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQueryWithReauth} from '../base-query';
import {API_URI} from '../../config/api';

/** 
 * This module defines the authentication-related API endpoints using RTK Query's `createApi`.
 * It handles user registration (via email or username), account creation, and login operations.
 * 
 * Each endpoint uses a shared `baseQueryWithReauth`, which automatically handles token refreshing 
 * and error handling.
 */
export const authApi = createApi({
  reducerPath: API_URI.AUTH.PATH,
  baseQuery: baseQueryWithReauth,
  endpoints: builder => {
    return {
      initialEmailRegistration: builder.mutation({
        query: postData => ({
          url: API_URI.AUTH.ENDPOINT.INIT_REGISTRATION_EMAIL.URI,
          method: API_URI.AUTH.ENDPOINT.INIT_REGISTRATION_EMAIL.METHOD,
          body: postData,
        }),
        transformResponse: (response: any) => {
          console.log('RestAPI Response', response);
          return response;
        },
        transformErrorResponse(baseQueryReturnValue) {
          console.log('Rest API ErrorResponse', baseQueryReturnValue);
          return baseQueryReturnValue;
        },
      }),
      initialUsernameRegistration: builder.mutation({
        query: postData => ({
          url: API_URI.AUTH.ENDPOINT.INIT_REGISTRATION_USERNAME.URI,
          method: API_URI.AUTH.ENDPOINT.INIT_REGISTRATION_USERNAME.METHOD,
          body: postData,
        }),
        transformResponse: (response: any) => {
          console.log('RestAPI Response', response);
          return response;
        },
        transformErrorResponse(baseQueryReturnValue) {
          console.log('Rest API ErrorResponse', baseQueryReturnValue);
          return baseQueryReturnValue;
        },
      }),
      registerUser: builder.mutation({
        query: postData => ({
          url: API_URI.AUTH.ENDPOINT.REGISTRATION.URI,
          method: API_URI.AUTH.ENDPOINT.REGISTRATION.METHOD,
          body: postData,
        }),
        transformResponse: (response: any) => {
          console.log('RestAPI Response', response);
          return response;
        },
        transformErrorResponse(baseQueryReturnValue) {
          console.log('Rest API ErrorResponse', baseQueryReturnValue);
          return baseQueryReturnValue;
        },
      }),
      loginUser: builder.mutation({
        query: postData => ({
          url: API_URI.AUTH.ENDPOINT.LOGIN.URI,
          method: API_URI.AUTH.ENDPOINT.LOGIN.METHOD,
          body: postData,
        }),
        transformResponse: (response: any) => {
          console.log('RestAPI Response', response);
          return response;
        },
        transformErrorResponse(baseQueryReturnValue) {
          console.log('Rest API ErrorResponse', baseQueryReturnValue);
          return baseQueryReturnValue;
        },
      }),
    };
  },
});

export const {
  useRegisterUserMutation,
  useInitialEmailRegistrationMutation,
  useInitialUsernameRegistrationMutation,
  useLoginUserMutation,
} = authApi;
