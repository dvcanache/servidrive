import type {
  PaymentGatewayPort,
  ChargeResult,
} from "../../application/ports/payment-gateway.port";
import type { Money } from "../../../financial-core/domain/value-objects/money";

export class ZinliAdapter implements PaymentGatewayPort {
  async charge(mandate: {
    userId: string;
    provider: any;
    vaultToken: string;
    amount: Money;
    reference: string;
  }): Promise<ChargeResult> {
    const response = await fetch(
      `${process.env.ZINLI_API_URL}/v1/charges`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.ZINLI_API_KEY}`,
        },
        body: JSON.stringify({
          token: mandate.vaultToken,
          amount: Number(mandate.amount.amount),
          currency: mandate.amount.currency,
          reference: mandate.reference,
        }),
      },
    );

    if (!response.ok) {
      return { success: false, error: `Zinli error: ${response.status}` };
    }

    const data = await response.json();
    return { success: true, transactionId: data.id };
  }
}
