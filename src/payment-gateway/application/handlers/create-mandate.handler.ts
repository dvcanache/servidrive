import { CommandHandler, EventBus } from "@nestjs/cqrs";
import { Inject, Injectable } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { CreateMandateCommand } from "../commands/create-mandate.command";
import type { PaymentMandateRepository } from "../../domain/repository-interfaces/payment-mandate-repository.interface";
import { PaymentMandate } from "../../domain/entities/payment-mandate.entity";
import { VaultToken } from "../../domain/value-objects/vault-token";
import { PaymentProvider } from "../../domain/value-objects/payment-provider";
import { MANDATE_REPOSITORY } from "../../payment-gateway.module";

@Injectable()
@CommandHandler(CreateMandateCommand)
export class CreateMandateHandler {
  constructor(
    @Inject(MANDATE_REPOSITORY)
    private readonly mandateRepo: PaymentMandateRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(
    command: CreateMandateCommand,
  ): Promise<{ mandateId: string }> {
    const mandate = PaymentMandate.create({
      id: uuid(),
      userId: command.userId,
      provider: command.provider as PaymentProvider,
      vaultToken: new VaultToken(command.vaultToken),
    });

    await this.mandateRepo.save(mandate);

    for (const event of mandate.domainEvents) {
      await this.eventBus.publish(event);
    }
    mandate.clearEvents();

    return { mandateId: mandate.id };
  }
}
