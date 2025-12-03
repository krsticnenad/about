import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { configService } from '../../config/config.service';

/**
 * JWT authentication strategy for legacy tokens.
 *
 * This strategy extends Passport's JWT Strategy to validate "old-jwt" tokens
 * sent in the Authorization header as Bearer tokens. It uses the secret key
 * from the application's configuration and enforces token expiration checks.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'old-jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getJwtSecret(),
    });
  }

  /**
   * Validates the decoded JWT payload.
   *
   * @param payload - The decoded JWT payload.
   * @returns An object containing the username and role to attach to the request.
   */
  async validate(payload: any) {
    return { username: payload.username, role: payload.role };
  }
}
