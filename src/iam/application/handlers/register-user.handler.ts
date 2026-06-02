import { CommandHandler, EventBus } from "@nestjs/cqrs";
import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import * as argon2 from "argon2";
import { RegisterUserCommand } from "../commands/register-user.command";
import type { UserRepository } from "../../domain/repository-interfaces/user-repository.interface";
import { User } from "../../domain/entities/user.entity";
import { TokenService } from "../../infrastructure/adapters/token.service";
import { AuthResponse } from "../dtos/auth-response.dto";
import { USER_REPOSITORY } from "../../iam.module";

@Injectable()
@CommandHandler(RegisterUserCommand)
export class RegisterUserHandler {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: UserRepository,
    private readonly tokenService: TokenService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RegisterUserCommand): Promise<AuthResponse> {
    const existing = await this.userRepo.findByEmail(command.email);
    if (existing) {
      throw new BadRequestException("Email already registered");
    }

    const passwordHash = await argon2.hash(command.password);
    const user = User.register({
      id: uuid(),
      email: command.email,
      passwordHash,
      fullName: command.fullName,
    });

    await this.userRepo.save(user);

    for (const event of user.domainEvents) {
      await this.eventBus.publish(event);
    }
    user.clearEvents();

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
