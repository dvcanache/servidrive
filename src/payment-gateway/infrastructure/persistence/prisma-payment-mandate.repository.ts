import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../prisma/prisma.service";
import type { PaymentMandateRepository } from "../../domain/repository-interfaces/payment-mandate-repository.interface";
import { PaymentMandate } from "../../domain/entities/payment-mandate.entity";
import { PaymentProvider } from "../../domain/value-objects/payment-provider";
import { VaultToken } from "../../domain/value-objects/vault-token";

@Injectable()
export class PrismaPaymentMandateRepository
  implements PaymentMandateRepository
{
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<PaymentMandate | null> {
    const record = await this.prisma.paymentMandate.findUnique({
      where: { id },
    });
    return record ? this.toDomain(record) : null;
  }

  async findByUserId(userId: string): Promise<PaymentMandate[]> {
    const records = await this.prisma.paymentMandate.findMany({
      where: { userId },
    });
    return records.map((r) => this.toDomain(r));
  }

  async findActiveByUserId(userId: string): Promise<PaymentMandate[]> {
    const records = await this.prisma.paymentMandate.findMany({
      where: { userId, isActive: true },
    });
    return records.map((r) => this.toDomain(r));
  }

  async findAllActive(): Promise<PaymentMandate[]> {
    const records = await this.prisma.paymentMandate.findMany({
      where: { isActive: true },
    });
    return records.map((r) => this.toDomain(r));
  }

  async save(mandate: PaymentMandate): Promise<void> {
    await this.prisma.paymentMandate.upsert({
      where: { id: mandate.id },
      create: {
        id: mandate.id,
        userId: mandate.userId,
        provider: mandate.provider as any,
        vaultToken: mandate.vaultToken.toString(),
        isActive: mandate.isActive,
      },
      update: {
        isActive: mandate.isActive,
      },
    });
  }

  private toDomain(record: any): PaymentMandate {
    return PaymentMandate.reconstitute({
      id: record.id,
      userId: record.userId,
      provider: record.provider as PaymentProvider,
      vaultToken: new VaultToken(record.vaultToken),
      isActive: record.isActive,
    });
  }
}
