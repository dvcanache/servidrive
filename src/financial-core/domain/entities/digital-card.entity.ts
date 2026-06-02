import { Money } from "../value-objects/money";
import { CardNumber } from "../value-objects/card-number";
import { CardIssuedEvent } from "../domain-events/card-issued.event";

export enum CardStatus {
  ACTIVE = "ACTIVE",
  BLOCKED = "BLOCKED",
  INACTIVE = "INACTIVE",
}

export class DigitalCard {
  private readonly _domainEvents: object[] = [];
  private _balance: Money;
  private _status: CardStatus;

  private constructor(
    readonly id: string,
    readonly userId: string,
    readonly cardNumber: CardNumber,
    balance: Money,
    status: CardStatus,
  ) {
    this._balance = balance;
    this._status = status;
  }

  static issue(props: {
    id: string;
    userId: string;
    cardNumber: CardNumber;
  }): DigitalCard {
    const card = new DigitalCard(
      props.id,
      props.userId,
      props.cardNumber,
      new Money(0),
      CardStatus.ACTIVE,
    );

    card.addDomainEvent(
      new CardIssuedEvent(card.id, card.userId, card.cardNumber.toMasked()),
    );

    return card;
  }

  static reconstitute(props: {
    id: string;
    userId: string;
    cardNumber: CardNumber;
    balance: Money;
    status: CardStatus;
  }): DigitalCard {
    return new DigitalCard(
      props.id,
      props.userId,
      props.cardNumber,
      props.balance,
      props.status,
    );
  }

  get balance(): Money {
    return this._balance;
  }

  get status(): CardStatus {
    return this._status;
  }

  get domainEvents(): readonly object[] {
    return this._domainEvents;
  }

  clearEvents(): void {
    this._domainEvents.length = 0;
  }

  private addDomainEvent(event: object): void {
    this._domainEvents.push(event);
  }

  get cardNumberHash(): string {
    return this.cardNumber.toString();
  }

  block(): void {
    this._status = CardStatus.BLOCKED;
  }

  activate(): void {
    this._status = CardStatus.ACTIVE;
  }

  deactivate(): void {
    this._status = CardStatus.INACTIVE;
  }

  credit(amount: Money): void {
    if (this._status === CardStatus.BLOCKED) {
      throw new Error("Cannot credit a blocked card");
    }
    this._balance = this._balance.add(amount);
  }

  debit(amount: Money): void {
    if (this._status === CardStatus.BLOCKED) {
      throw new Error("Cannot debit a blocked card");
    }
    this._balance = this._balance.subtract(amount);
  }
}
