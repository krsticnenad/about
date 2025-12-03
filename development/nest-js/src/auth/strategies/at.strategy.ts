import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { configService } from '../../config/config.service';
import { JwtPayload } from '../types/jwt-payload.type';

/**
 * JWT authentication strategy for access tokens.
 *
 * This strategy extends Passport's JWT Strategy to validate access tokens
 * sent in the Authorization header as Bearer tokens. It uses the secret key
 * from the application's configuration and enforces token expiration checks.
 *
 * The `validate` method is called automatically by Passport after a token
 * is verified and returns the decoded payload to be attached to the request object.
 */
@Injectable()
export class AtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getJwtSecret(),
    });
  }

  /**
   * Validates the JWT payload after the token is verified.
   *
   * @param payload - The decoded JWT payload.
   * @returns The same payload to be attached to the request object.
   */
  validate(payload: JwtPayload) {
    return payload;
  }
}
