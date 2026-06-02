import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { PrismaUserRepository } from "./infrastructure/persistence/prisma-user.repository";
import { TokenService } from "./infrastructure/adapters/token.service";
import { JwtStrategy } from "./infrastructure/adapters/jwt.strategy";
import { AuthController } from "./infrastructure/controllers/auth.controller";
import { KycController } from "./infrastructure/controllers/kyc.controller";
import { RegisterUserHandler } from "./application/handlers/register-user.handler";
import { LoginHandler } from "./application/handlers/login.handler";
import { RefreshTokenHandler } from "./application/handlers/refresh-token.handler";
import { ApproveKycHandler } from "./application/handlers/approve-kyc.handler";

export const USER_REPOSITORY = "UserRepository";

@Module({
  imports: [
    CqrsModule,
    PassportModule.register({ defaultStrategy: "jwt" }),
    JwtModule.register({}),
  ],
  controllers: [AuthController, KycController],
  providers: [
    TokenService,
    JwtStrategy,
    RegisterUserHandler,
    LoginHandler,
    RefreshTokenHandler,
    ApproveKycHandler,
    { provide: USER_REPOSITORY, useClass: PrismaUserRepository },
  ],
  exports: [USER_REPOSITORY],
})
export class IamModule {}
