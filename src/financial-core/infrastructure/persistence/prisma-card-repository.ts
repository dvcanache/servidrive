import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../prisma/prisma.service";
import { CardRepository } from "../../domain/repository-interfaces/card-repository.interface";
import {
  DigitalCard,
  CardStatus,
} from "../../domain/entities/digital-card.entity";
import { CardNumber } from "../../domain/value-objects/card-number";
import { Money } from "../../domain/value-objects/money";

@Injectable()
export class PrismaCardRepository implements CardRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<DigitalCard | null> {
    const record = await this.prisma.digitalCard.findUnique({
      where: { id },
    });
    return record ? this.toDomain(record) : null;
  }

  async findByUserId(userId: string): Promise<DigitalCard[]> {
    const records = await this.prisma.digitalCard.findMany({
      where: { userId },
    });
    return records.map((r) => this.toDomain(r));
  }

  async save(card: DigitalCard): Promise<void> {
    const data = {
      userId: card.userId,
      cardNumberHash: card.cardNumberHash,
      balanceAmount: card.balance.amount,
      status: card.status as any,
    };

    await this.prisma.digitalCard.upsert({
      where: { id: card.id },
      create: { id: card.id, ...data },
      update: data,
    });
  }

  private toDomain(record: any): DigitalCard {
    return DigitalCard.reconstitute({
      id: record.id,
      userId: record.userId,
      cardNumber: new CardNumber(record.cardNumberHash),
      balance: new Money(Number(record.balanceAmount)),
      status: record.status as CardStatus,
    });
  }
}
