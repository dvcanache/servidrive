export class KycStatusChangedEvent {
  constructor(
    readonly userId: string,
    readonly previousStatus: string,
    readonly newStatus: string,
    readonly occurredAt: Date = new Date(),
  ) {}
}
