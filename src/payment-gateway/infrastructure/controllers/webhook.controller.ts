import { Controller, Post, Body, HttpCode, HttpStatus } from "@nestjs/common";
import { CommandBus } from "@nestjs/cqrs";
import { FinalizeRechargeCommand } from "../../application/commands/finalize-recharge.command";

@Controller("webhooks")
export class WebhookController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post("zinli")
  @HttpCode(HttpStatus.OK)
  async handleZinli(@Body() body: any) {
    return this.commandBus.execute(
      new FinalizeRechargeCommand("ZINLI", body.id, body.status),
    );
  }

  @Post("binance-pay")
  @HttpCode(HttpStatus.OK)
  async handleBinancePay(@Body() body: any) {
    return this.commandBus.execute(
      new FinalizeRechargeCommand(
        "BINANCE_PAY",
        body.transactionId,
        body.status,
      ),
    );
  }

  @Post("bank-transfer")
  @HttpCode(HttpStatus.OK)
  async handleBankTransfer(@Body() body: any) {
    return this.commandBus.execute(
      new FinalizeRechargeCommand(
        "BANK_TRANSFER",
        body.transferId,
        body.status,
      ),
    );
  }
}
