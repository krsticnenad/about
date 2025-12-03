import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { ForbiddenException, Injectable } from '@nestjs/common';
import { configService } from '../../config/config.service';
import { JwtPayload } from '../types/jwt-payload.type';

/**
 * JWT authentication strategy for refresh tokens.
 *
 * This strategy extends Passport's JWT Strategy to validate "jwt-refresh" tokens
 * sent in the Authorization header as Bearer tokens. It uses the refresh token secret
 * from the application's configuration and enforces token expiration checks.
 * The original request is passed to the callback to access the raw token.
 */

@Injectable()
export class RtStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getJwtRefreshSecret(),
      passReqToCallback: true,
    });
  }

  /**
   * Validates the decoded JWT payload and extracts the refresh token from the request.
   *
   * @param req - The incoming HTTP request object.
   * @param payload - The decoded JWT payload.
   * @throws {ForbiddenException} If the refresh token is missing or malformed.
   * @returns An object containing the original payload and the extracted refresh token.
   */

  validate(req: Request, payload: JwtPayload) {
    const refreshToken = req
      ?.get('authorization')
      ?.replace('Bearer', '')
      .trim();

    if (!refreshToken) throw new ForbiddenException('Refresh token malformed');

    return {
      ...payload,
      refreshToken,
    };
  }
}
