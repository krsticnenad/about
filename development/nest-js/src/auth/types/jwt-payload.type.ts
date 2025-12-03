/**
 * Payload contained in a JWT.
 *
 * @property sub - The subject or user ID.
 * @property username - The username of the authenticated user.
 * @property role - The role ID or level of the user.
 */
export class JwtPayload {
  sub: number;
  username: string;
  role: number;
}
