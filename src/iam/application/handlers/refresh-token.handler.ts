import { CommandHandler } from "@nestjs/cqrs";
import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { RefreshTokenCommand } from "../commands/refresh-token.command";
import { TokenService } from "../../infrastructure/adapters/token.service";
import { AuthResponse } from "../dtos/auth-response.dto";
import type { UserRepository } from "../../domain/repository-interfaces/user-repository.interface";
import { USER_REPOSITORY } from "../../iam.module";

@Injectable()
@CommandHandler(RefreshTokenCommand)
export class RefreshTokenHandler {
  constructor(
    private readonly tokenService: TokenService,
    @Inject(USER_REPOSITORY) private readonly userRepo: UserRepository,
  ) {}

  async execute(command: RefreshTokenCommand): Promise<AuthResponse> {
    let payload: { sub: string; jti: string };
    try {
      payload = this.tokenService.verifyRefreshToken(command.refreshToken);
    } catch {
      throw new UnauthorizedException("Invalid refresh token");
    }

    const user = await this.userRepo.findById(payload.sub);
    if (!user) {
      throw new UnauthorizedException("User not found");
    }

    const accessToken = this.tokenService.signAccessToken({
      sub: user.id,
      email: user.email,
    });
    const refreshToken = this.tokenService.signRefreshToken({
      sub: user.id,
      jti: uuid(),
    });

    return {
      accessToken,
      refreshToken,
      user: { id: user.id, email: user.email, fullName: user.fullName },
    };
  }
}
