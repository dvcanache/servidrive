export class ProcessTripPaymentCommand {
  constructor(
    readonly cardId: string,
    readonly userId: string,
    readonly idempotencyKey: string,
    readonly amount: number,
    readonly reference: string,
  ) {}
}
