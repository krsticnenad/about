import { API_URI, ROUTES } from "@/config/api";
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./base-query";
import { LoginCredentials } from "@/interface/login-credentials";

/**
 * RTK Query API slice for user-related operations.
 *
 * Provides endpoints for logging in users and creating new users.
 * Uses `baseQueryWithReauth` to automatically handle authorization headers
 * and can be extended to handle token refresh or error handling.
 *
 * Endpoints:
 * - login: Performs user login with provided credentials.
 * - createUser: Creates a new user with the provided data.
 */
export const usersApi = createApi({
  reducerPath: ROUTES.USERS,
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials: LoginCredentials) => ({
        url: API_URI.USERS.LOGIN,
        method: "POST",
        body: credentials,
      }),
    }),

    createUser: builder.mutation({
      query: (body: any) => ({
        url: API_URI.USERS.CREATE,
        method: "POST",
        body: body,
      }),
      transformResponse: (response: any) => {
        console.log("RestAPI Response", response);
        return response;
      },
    }),
  }),
});

export const { useLoginMutation, useCreateUserMutation } = usersApi;
