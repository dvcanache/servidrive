import { CommandHandler, EventBus } from "@nestjs/cqrs";
import { Inject, Injectable } from "@nestjs/common";
import { IssueDigitalCardCommand } from "../commands/issue-digital-card.command";
import type { CardRepository } from "../../domain/repository-interfaces/card-repository.interface";
import { DigitalCard } from "../../domain/entities/digital-card.entity";
import { CardNumber } from "../../domain/value-objects/card-number";
import { CARD_REPOSITORY } from "../../financial-core.module";

@Injectable()
@CommandHandler(IssueDigitalCardCommand)
export class IssueDigitalCardHandler {
  constructor(
    @Inject(CARD_REPOSITORY)
    private readonly cardRepo: CardRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: IssueDigitalCardCommand): Promise<{ cardId: string }> {
    const card = DigitalCard.issue({
      id: command.cardId,
      userId: command.userId,
      cardNumber: new CardNumber(command.cardNumber),
    });

    await this.cardRepo.save(card);

    for (const event of card.domainEvents) {
      await this.eventBus.publish(event);
    }
    card.clearEvents();

    return { cardId: card.id };
  }
}
