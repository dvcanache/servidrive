import type {
  PaymentGatewayPort,
  ChargeResult,
} from "../../application/ports/payment-gateway.port";
import type { Money } from "../../../financial-core/domain/value-objects/money";

export class BinancePayAdapter implements PaymentGatewayPort {
  async charge(mandate: {
    userId: string;
    provider: any;
    vaultToken: string;
    amount: Money;
    reference: string;
  }): Promise<ChargeResult> {
    const response = await fetch(
      `${process.env.BINANCE_PAY_API_URL}/v1/payment`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Binance-Token": process.env.BINANCE_PAY_API_KEY ?? "",
        },
        body: JSON.stringify({
          prepayId: mandate.vaultToken,
          amount: Number(mandate.amount.amount),
          currency: mandate.amount.currency,
          merchantReference: mandate.reference,
        }),
      },
    );

    if (!response.ok) {
      return { success: false, error: `Binance Pay error: ${response.status}` };
    }

    const data = await response.json();
    return { success: true, transactionId: data.transactionId };
  }
}
