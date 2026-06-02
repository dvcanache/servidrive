import { CommandHandler } from "@nestjs/cqrs";
import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import * as argon2 from "argon2";
import { v4 as uuid } from "uuid";
import { LoginCommand } from "../commands/login.command";
import type { UserRepository } from "../../domain/repository-interfaces/user-repository.interface";
import { TokenService } from "../../infrastructure/adapters/token.service";
import { AuthResponse } from "../dtos/auth-response.dto";
import { USER_REPOSITORY } from "../../iam.module";

@Injectable()
@CommandHandler(LoginCommand)
export class LoginHandler {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: UserRepository,
    private readonly tokenService: TokenService,
  ) {}

  async execute(command: LoginCommand): Promise<AuthResponse> {
    const user = await this.userRepo.findByEmail(command.email);
    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const valid = await argon2.verify(user.passwordHash, command.password);
    if (!valid) {
      throw new UnauthorizedException("Invalid credentials");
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
