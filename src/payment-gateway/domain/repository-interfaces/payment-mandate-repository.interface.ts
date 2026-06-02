import type { PaymentMandate } from "../entities/payment-mandate.entity";

export interface PaymentMandateRepository {
  findById(id: string): Promise<PaymentMandate | null>;
  findByUserId(userId: string): Promise<PaymentMandate[]>;
  findActiveByUserId(userId: string): Promise<PaymentMandate[]>;
  findAllActive(): Promise<PaymentMandate[]>;
  save(mandate: PaymentMandate): Promise<void>;
}
