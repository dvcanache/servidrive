import { Money } from "../value-objects/money";

export enum TransactionType {
  CREDIT = "CREDIT",
  DEBIT = "DEBIT",
}

export class LedgerTransaction {
  constructor(
    readonly id: string,
    readonly cardId: string,
    readonly idempotencyKey: string,
    readonly type: TransactionType,
    readonly amount: Money,
    readonly reference: string,
    readonly createdAt: Date = new Date(),
  ) {}

  static createDebit(props: {
    id: string;
    cardId: string;
    idempotencyKey: string;
    amount: Money;
    reference: string;
  }): LedgerTransaction {
    return new LedgerTransaction(
      props.id,
      props.cardId,
      props.idempotencyKey,
      TransactionType.DEBIT,
      props.amount,
      props.reference,
    );
  }

  static createCredit(props: {
    id: string;
    cardId: string;
    idempotencyKey: string;
    amount: Money;
    reference: string;
  }): LedgerTransaction {
    return new LedgerTransaction(
      props.id,
      props.cardId,
      props.idempotencyKey,
      TransactionType.CREDIT,
      props.amount,
      props.reference,
    );
  }
}
