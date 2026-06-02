export class PaymentProcessedEvent {
  constructor(
    readonly transactionId: string,
    readonly cardId: string,
    readonly userId: string,
    readonly amount: number,
    readonly type: string,
    readonly reference: string,
    readonly occurredAt: Date = new Date(),
  ) {}
}
