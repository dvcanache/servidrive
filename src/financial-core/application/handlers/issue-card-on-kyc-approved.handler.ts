import { EventsHandler, CommandBus } from "@nestjs/cqrs";
import { Injectable } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { KycStatusChangedEvent } from "../../../iam/domain/domain-events/kyc-status-changed.event";
import { IssueDigitalCardCommand } from "../../application/commands/issue-digital-card.command";
import { CardNumberGenerator } from "../../infrastructure/adapters/card-number-generator";

@Injectable()
@EventsHandler(KycStatusChangedEvent)
export class IssueCardOnKycApprovedHandler {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly cardNumberGenerator: CardNumberGenerator,
  ) {}

  async handle(event: KycStatusChangedEvent): Promise<void> {
    if (event.newStatus !== "APPROVED") return;

    const cardNumber = this.cardNumberGenerator.generate();

    await this.commandBus.execute(
      new IssueDigitalCardCommand(event.userId, uuid(), cardNumber),
    );
  }
}
