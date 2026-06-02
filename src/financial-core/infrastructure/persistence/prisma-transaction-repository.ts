import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../prisma/prisma.service";
import type { TransactionRepository } from "../../domain/repository-interfaces/transaction-repository.interface";
import {
  LedgerTransaction,
  TransactionType,
} from "../../domain/entities/ledger-transaction.entity";
import { Money } from "../../domain/value-objects/money";

@Injectable()
export class PrismaTransactionRepository implements TransactionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<LedgerTransaction | null> {
    const record = await this.prisma.ledgerTransaction.findUnique({
      where: { id },
    });
    return record ? this.toDomain(record) : null;
  }

  async findByIdempotencyKey(
    key: string,
  ): Promise<LedgerTransaction | null> {
    const record = await this.prisma.ledgerTransaction.findUnique({
      where: { idempotencyKey: key },
    });
    return record ? this.toDomain(record) : null;
  }

  async findByCardId(cardId: string): Promise<LedgerTransaction[]> {
    const records = await this.prisma.ledgerTransaction.findMany({
      where: { cardId },
      orderBy: { createdAt: "desc" },
    });
    return records.map((r) => this.toDomain(r));
  }

  async save(transaction: LedgerTransaction): Promise<void> {
    await this.prisma.ledgerTransaction.create({
      data: {
        id: transaction.id,
        cardId: transaction.cardId,
        idempotencyKey: transaction.idempotencyKey,
        type: transaction.type as any,
        amount: transaction.amount.amount,
        reference: transaction.reference,
      },
    });
  }

  private toDomain(record: any): LedgerTransaction {
    return new LedgerTransaction(
      record.id,
      record.cardId,
      record.idempotencyKey,
      record.type as TransactionType,
      new Money(Number(record.amount)),
      record.reference,
      record.createdAt,
    );
  }
}
