import { toaster } from "@/components/ui/toaster";
import { BASE_API_URL } from "@/config/api";
import { logout } from "@/slices/auth";
import { StoreType } from "@/store";
import {
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
  QueryReturnValue,
} from "@reduxjs/toolkit/query";

/**
 * Base query function for RTK Query with automatic Authorization header.
 *
 * Sets the `Authorization` header using the access token from the Redux store
 * if available. All API requests will use the configured `BASE_API_URL`.
 */
const baseQuery = fetchBaseQuery({
  baseUrl: BASE_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as StoreType).auth.accessToken;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

/**
 * Wrapper around the baseQuery to handle additional behaviors such as token re-authentication.
 *
 * Currently, it performs a standard API request using `baseQuery`. Can be extended
 * to automatically refresh tokens or handle specific error responses.
 *
 * @param args - The arguments for the API request (endpoint, method, body, etc.).
 * @param api - The RTK Query API object providing `getState`, `dispatch`, and other helpers.
 * @param extraOptions - Optional extra options for the query.
 * @returns The result of the API request, including data or error information.
 */
export const baseQueryWithReauth = async (
  args: any,
  api: any,
  extraOptions: any
) => {
  let result: QueryReturnValue<
    unknown,
    FetchBaseQueryError,
    FetchBaseQueryMeta
  > = await baseQuery(args, api, extraOptions);

  return result;
};
