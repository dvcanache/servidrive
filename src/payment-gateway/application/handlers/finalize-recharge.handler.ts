import { CommandHandler, EventBus } from "@nestjs/cqrs";
import { Inject, Injectable } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { FinalizeRechargeCommand } from "../commands/finalize-recharge.command";
import type { PaymentGatewayPort } from "../ports/payment-gateway.port";
import { Money } from "../../../financial-core/domain/value-objects/money";
import { PAYMENT_GATEWAY } from "../../payment-gateway.module";

@Injectable()
@CommandHandler(FinalizeRechargeCommand)
export class FinalizeRechargeHandler {
  constructor(
    @Inject(PAYMENT_GATEWAY) private readonly gateway: PaymentGatewayPort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(
    command: FinalizeRechargeCommand,
  ): Promise<{ success: boolean }> {
    const result = await this.gateway.charge({
      userId: command.userId ?? "",
      provider: command.provider as any,
      vaultToken: "",
      amount: new Money(command.amount ?? 0),
      reference: uuid(),
    });

    return { success: result.success };
  }
}
