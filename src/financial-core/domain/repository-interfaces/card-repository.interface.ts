import { DigitalCard } from "../entities/digital-card.entity";

export interface CardRepository {
  findById(id: string): Promise<DigitalCard | null>;
  findByUserId(userId: string): Promise<DigitalCard[]>;
  save(card: DigitalCard): Promise<void>;
}
