import { jwtDecode } from 'jwt-decode';
import type { RootState } from '../store';
import { useSelector } from 'react-redux';

export interface JwtPayload {
  sub?: string;
  username?: string;
  role?: number;
  iat: number;
  exp: number;
}

/**
 * Retrieves the current access token from the Redux store using a selector hook.
 *
 * @returns {string | undefined} The access token, or undefined if not set.
 */
function getAccessToken() {
  const accessToken = useSelector((state: RootState) => state.auth.accessToken);
  return accessToken;
}

/**
 * Provides helper functions for retrieving and decoding the JWT access token from Redux state.
 *
 * - `getAccessToken`: Returns the current access token from the Redux store.
 * - `getAccessTokenDecoded<T>`: Decodes the access token and returns its payload.
 *
 * Note: These functions rely on React hooks and should be used within functional components.
 *
 * @typedef JwtPayload Basic structure of a decoded JWT.
 */
export function getAccessTokenDecoded<T = JwtPayload>(): T {
  return jwtDecode<T>(getAccessToken() || '');
}
