import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../prisma/prisma.service";
import { UserRepository } from "../../domain/repository-interfaces/user-repository.interface";
import { User, KycStatus } from "../../domain/entities/user.entity";

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { id } });
    return record ? this.toDomain(record) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { email } });
    return record ? this.toDomain(record) : null;
  }

  async save(user: User): Promise<void> {
    const data = {
      email: user.email,
      passwordHash: user.passwordHash,
      fullName: user.fullName,
      kycStatus: user.kycStatus as any,
      autoDebitEnabled: user.autoDebitEnabled,
    };

    await this.prisma.user.upsert({
      where: { id: user.id },
      create: { id: user.id, ...data },
      update: data,
    });
  }

  private toDomain(record: any): User {
    return User.reconstitute({
      id: record.id,
      email: record.email,
      passwordHash: record.passwordHash,
      fullName: record.fullName,
      kycStatus: record.kycStatus as KycStatus,
      autoDebitEnabled: record.autoDebitEnabled,
    });
  }
}
