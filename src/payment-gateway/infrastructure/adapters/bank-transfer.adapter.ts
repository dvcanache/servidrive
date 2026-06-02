import type {
  PaymentGatewayPort,
  ChargeResult,
} from "../../application/ports/payment-gateway.port";
import type { Money } from "../../../financial-core/domain/value-objects/money";

export class BankTransferAdapter implements PaymentGatewayPort {
  async charge(mandate: {
    userId: string;
    provider: any;
    vaultToken: string;
    amount: Money;
    reference: string;
  }): Promise<ChargeResult> {
    const response = await fetch(
      `${process.env.BANK_API_URL}/v1/transfers`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.BANK_API_KEY}`,
        },
        body: JSON.stringify({
          mandateToken: mandate.vaultToken,
          amount: Number(mandate.amount.amount),
          currency: mandate.amount.currency,
          externalReference: mandate.reference,
        }),
      },
    );

    if (!response.ok) {
      return {
        success: false,
        error: `Bank transfer error: ${response.status}`,
      };
    }

    const data = await response.json();
    return { success: true, transactionId: data.transferId };
  }
}
