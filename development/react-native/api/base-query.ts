import { StoreType } from "../store";
import { CONFIG } from "../config";
import {
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
  QueryReturnValue,
} from "@reduxjs/toolkit/query";

const baseQuery = fetchBaseQuery({
  baseUrl: CONFIG.API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as StoreType).auth.accessToken;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

/**
 * This module defines the base query logic used by RTK Query for making API requests,
 * with support for attaching authorization headers and handling token-based authentication.
 */

export const baseQueryWithReauth = async (
  args: any,
  api: any,
  extraOptions: any
) => {
  const fullUrl = `${CONFIG.API_BASE_URL}${args.url}`;

  let result: QueryReturnValue<
    unknown,
    FetchBaseQueryError,
    FetchBaseQueryMeta
  > = await baseQuery(args, api, extraOptions);

  // Interceptor goes here

  return result;
};
