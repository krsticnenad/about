import { useState, useCallback } from "react";
import { useSecureStorage } from "../hooks/use-storage";
import { JwtPayload } from "../utils/jwt";

/**
 * Custom React hook to manage JWT refresh tokens and payload.
 *
 * Provides functionality to store, remove, and access the refresh token
 * using secure storage, and keeps the decoded JWT payload in state.
 *
 * @returns {{
 *   refresh: string | null,
 *   payload: JwtPayload | null,
 *   storeToken: (refreshToken: string) => Promise<void>,
 *   removeToken: () => Promise<void>,
 *   initialized: boolean
 * }}
 */
export function useJwt() {
  const {
    value: refresh,
    storeValue: setRefresh,
    removeValue: removeRefresh,
    isInitialized: isRefreshTokenInitialized,
  } = useSecureStorage<string>("refreshToken");

  const [payload, setPayload] = useState<JwtPayload | null>(null);

  const storeToken = useCallback(
    async (refreshToken: string) => {
      await setRefresh(refreshToken);
    },
    [setRefresh]
  );

  const removeToken = useCallback(async () => {
    await removeRefresh();
    setPayload(null);
  }, [removeRefresh]);

  return {
    refresh,
    payload,
    storeToken,
    removeToken,
    initialized: isRefreshTokenInitialized,
  };
}
