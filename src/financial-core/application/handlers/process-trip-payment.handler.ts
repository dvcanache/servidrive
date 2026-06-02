import { CommandHandler, EventBus } from "@nestjs/cqrs";
import { Inject, Injectable, ConflictException } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { ProcessTripPaymentCommand } from "../commands/process-trip-payment.command";
import type { CardRepository } from "../../domain/repository-interfaces/card-repository.interface";
import type { TransactionRepository } from "../../domain/repository-interfaces/transaction-repository.interface";
import { Money } from "../../domain/value-objects/money";
import { LedgerTransaction } from "../../domain/entities/ledger-transaction.entity";
import { PaymentProcessedEvent } from "../../domain/domain-events/payment-processed.event";
import { CARD_REPOSITORY, TRANSACTION_REPOSITORY } from "../../financial-core.module";

@Injectable()
@CommandHandler(ProcessTripPaymentCommand)
export class ProcessTripPaymentHandler {
  constructor(
    @Inject(CARD_REPOSITORY) private readonly cardRepo: CardRepository,
    @Inject(TRANSACTION_REPOSITORY)
    private readonly txRepo: TransactionRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(
    command: ProcessTripPaymentCommand,
  ): Promise<{ transactionId: string }> {
    const existing = await this.txRepo.findByIdempotencyKey(
      command.idempotencyKey,
    );
    if (existing) {
      throw new ConflictException("Idempotency key already processed");
    }

    const card = await this.cardRepo.findById(command.cardId);
    if (!card) {
      throw new Error("Card not found");
    }

    card.debit(new Money(command.amount));

    const transaction = LedgerTransaction.createDebit({
      id: uuid(),
      cardId: card.id,
      idempotencyKey: command.idempotencyKey,
      amount: new Money(command.amount),
      reference: command.reference,
    });

    await this.cardRepo.save(card);
    await this.txRepo.save(transaction);

    await this.eventBus.publish(
      new PaymentProcessedEvent(
        transaction.id,
        card.id,
        command.userId,
        command.amount,
        "DEBIT",
        command.reference,
      ),
    );

    return { transactionId: transaction.id };
  }
}
