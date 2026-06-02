import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class TokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  signAccessToken(payload: { sub: string; email: string }): string {
    return this.jwt.sign(payload, {
      secret: this.config.get<string>("JWT_SECRET"),
      expiresIn: "15m",
    });
  }

  signRefreshToken(payload: { sub: string; jti: string }): string {
    return this.jwt.sign(payload, {
      secret: this.config.get<string>("JWT_REFRESH_SECRET"),
      expiresIn: "7d",
    });
  }

  verifyAccessToken(token: string): { sub: string; email: string } {
    return this.jwt.verify(token, {
      secret: this.config.get<string>("JWT_SECRET"),
    });
  }

  verifyRefreshToken(token: string): { sub: string; jti: string } {
    return this.jwt.verify(token, {
      secret: this.config.get<string>("JWT_REFRESH_SECRET"),
    });
  }
}
