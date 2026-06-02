import { Injectable } from "@nestjs/common";
import type {
  PaymentGatewayPort,
  ChargeResult,
} from "../../application/ports/payment-gateway.port";
import type { Money } from "../../../financial-core/domain/value-objects/money";
import { ZinliAdapter } from "./zinli.adapter";
import { BinancePayAdapter } from "./binance-pay.adapter";
import { BankTransferAdapter } from "./bank-transfer.adapter";
import { PaymentProvider } from "../../domain/value-objects/payment-provider";

@Injectable()
export class PaymentGatewayService implements PaymentGatewayPort {
  private readonly adapters: Record<string, PaymentGatewayPort>;

  constructor() {
    this.adapters = {
      [PaymentProvider.ZINLI]: new ZinliAdapter(),
      [PaymentProvider.BINANCE_PAY]: new BinancePayAdapter(),
      [PaymentProvider.BANK_TRANSFER]: new BankTransferAdapter(),
    };
  }

  async charge(mandate: {
    userId: string;
    provider: PaymentProvider;
    vaultToken: string;
    amount: Money;
    reference: string;
  }): Promise<ChargeResult> {
    const adapter = this.adapters[mandate.provider];
    if (!adapter) {
      return { success: false, error: `Unknown provider: ${mandate.provider}` };
    }
    return adapter.charge(mandate);
  }
}
