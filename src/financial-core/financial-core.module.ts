import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { PrismaCardRepository } from "./infrastructure/persistence/prisma-card-repository";
import { PrismaTransactionRepository } from "./infrastructure/persistence/prisma-transaction-repository";
import { IssueDigitalCardHandler } from "./application/handlers/issue-digital-card.handler";
import { ProcessTripPaymentHandler } from "./application/handlers/process-trip-payment.handler";
import { IssueCardOnKycApprovedHandler } from "./application/handlers/issue-card-on-kyc-approved.handler";
import { CardNumberGenerator } from "./infrastructure/adapters/card-number-generator";

export const CARD_REPOSITORY = "CardRepository";
export const TRANSACTION_REPOSITORY = "TransactionRepository";

@Module({
  imports: [CqrsModule],
  providers: [
    IssueDigitalCardHandler,
    ProcessTripPaymentHandler,
    IssueCardOnKycApprovedHandler,
    CardNumberGenerator,
    { provide: CARD_REPOSITORY, useClass: PrismaCardRepository },
    { provide: TRANSACTION_REPOSITORY, useClass: PrismaTransactionRepository },
  ],
  exports: [CARD_REPOSITORY, TRANSACTION_REPOSITORY],
})
export class FinancialCoreModule {}
