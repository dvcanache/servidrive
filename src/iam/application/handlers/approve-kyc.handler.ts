import { CommandHandler, EventBus } from "@nestjs/cqrs";
import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { ApproveKycCommand } from "../commands/approve-kyc.command";
import type { UserRepository } from "../../domain/repository-interfaces/user-repository.interface";
import { USER_REPOSITORY } from "../../iam.module";

@Injectable()
@CommandHandler(ApproveKycCommand)
export class ApproveKycHandler {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: UserRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ApproveKycCommand): Promise<void> {
    const user = await this.userRepo.findById(command.userId);
    if (!user) throw new NotFoundException("User not found");

    user.approveKyc();

    await this.userRepo.save(user);

    for (const event of user.domainEvents) {
      await this.eventBus.publish(event);
    }
    user.clearEvents();
  }
}
