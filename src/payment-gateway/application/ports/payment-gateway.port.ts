import { Money } from "../../../financial-core/domain/value-objects/money";
import { PaymentProvider } from "../../domain/value-objects/payment-provider";

export interface ChargeResult {
  success: boolean;
  transactionId?: string;
  error?: string;
}

export interface PaymentGatewayPort {
  charge(mandate: {
    userId: string;
    provider: PaymentProvider;
    vaultToken: string;
    amount: Money;
    reference: string;
  }): Promise<ChargeResult>;
}
