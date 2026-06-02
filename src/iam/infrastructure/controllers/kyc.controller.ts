import { Controller, Post, Param, UseGuards, HttpCode, HttpStatus } from "@nestjs/common";
import { CommandBus } from "@nestjs/cqrs";
import { ApproveKycCommand } from "../../application/commands/approve-kyc.command";
import { JwtAuthGuard } from "./jwt-auth.guard";

@Controller("kyc")
@UseGuards(JwtAuthGuard)
export class KycController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post(":userId/approve")
  @HttpCode(HttpStatus.OK)
  async approve(@Param("userId") userId: string) {
    await this.commandBus.execute(new ApproveKycCommand(userId));
  }
}
