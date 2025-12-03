import { AuthGuard } from '@nestjs/passport';

/**
 * Guard for handling JWT refresh token authentication.
 *
 * Extends NestJS AuthGuard to protect routes that require a valid
 * refresh token using the 'jwt-refresh' strategy.
 */
export class RtGuard extends AuthGuard('jwt-refresh') {
  constructor() {
    super();
  }
}
