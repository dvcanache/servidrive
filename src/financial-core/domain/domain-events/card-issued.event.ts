export class CardIssuedEvent {
  constructor(
    readonly cardId: string,
    readonly userId: string,
    readonly cardNumberMasked: string,
    readonly occurredAt: Date = new Date(),
  ) {}
}
