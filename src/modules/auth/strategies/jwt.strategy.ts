import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config";

/**
 * JwtStrategy — SINGLE RESPONSIBILITY: validate JWT tokens from requests.
 * Only JWT extraction and validation. Passport integration.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>("app.jwt.secret") ?? "default-secret",
    });
  }

  async validate(payload: { sub: string; email: string }) {
    // Attached to request.user
    return { id: payload.sub, email: payload.email };
  }
}
