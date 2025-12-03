/**
 * Represents the authentication tokens returned by the API.
 *
 * @property accessToken - The JWT used for authorizing requests.
 * @property refreshToken - The token used to obtain a new access token when it expires.
 */
export type Tokens = {
  accessToken: string;
  refreshToken: string;
};
