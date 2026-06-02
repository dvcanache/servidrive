import { PaymentProvider } from "../../domain/value-objects/payment-provider";

export class CreateMandateCommand {
  constructor(
    readonly userId: string,
    readonly provider: PaymentProvider,
    readonly vaultToken: string,
  ) {}
}
