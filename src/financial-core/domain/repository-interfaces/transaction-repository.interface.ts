import type { LedgerTransaction } from "../entities/ledger-transaction.entity";

export interface TransactionRepository {
  findById(id: string): Promise<LedgerTransaction | null>;
  findByIdempotencyKey(key: string): Promise<LedgerTransaction | null>;
  findByCardId(cardId: string): Promise<LedgerTransaction[]>;
  save(transaction: LedgerTransaction): Promise<void>;
}
