import { PaymentProvider } from "../value-objects/payment-provider";

export class MandateCreatedEvent {
  constructor(
    readonly mandateId: string,
    readonly userId: string,
    readonly provider: PaymentProvider,
    readonly occurredAt: Date = new Date(),
  ) {}
}
