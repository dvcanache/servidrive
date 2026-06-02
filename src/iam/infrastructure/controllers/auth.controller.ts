import { Controller, Post, Body, HttpCode, HttpStatus } from "@nestjs/common";
import { CommandBus } from "@nestjs/cqrs";
import { RegisterUserCommand } from "../../application/commands/register-user.command";
import { LoginCommand } from "../../application/commands/login.command";
import { RefreshTokenCommand } from "../../application/commands/refresh-token.command";

@Controller("auth")
export class AuthController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post("register")
  async register(
    @Body() body: { email: string; password: string; fullName: string },
  ) {
    return this.commandBus.execute(
      new RegisterUserCommand(body.email, body.password, body.fullName),
    );
  }

  @HttpCode(HttpStatus.OK)
  @Post("login")
  async login(@Body() body: { email: string; password: string }) {
    return this.commandBus.execute(
      new LoginCommand(body.email, body.password),
    );
  }

  @HttpCode(HttpStatus.OK)
  @Post("refresh")
  async refresh(@Body() body: { refreshToken: string }) {
    return this.commandBus.execute(
      new RefreshTokenCommand(body.refreshToken),
    );
  }
}
