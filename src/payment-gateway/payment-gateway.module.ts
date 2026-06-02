import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { PrismaPaymentMandateRepository } from "./infrastructure/persistence/prisma-payment-mandate.repository";
import { PaymentGatewayService } from "./infrastructure/adapters/payment-gateway.service";
import { WebhookController } from "./infrastructure/controllers/webhook.controller";
import { CreateMandateHandler } from "./application/handlers/create-mandate.handler";
import { FinalizeRechargeHandler } from "./application/handlers/finalize-recharge.handler";

export const MANDATE_REPOSITORY = "PaymentMandateRepository";
export const PAYMENT_GATEWAY = "PaymentGatewayPort";

@Module({
  imports: [CqrsModule],
  controllers: [WebhookController],
  providers: [
    CreateMandateHandler,
    FinalizeRechargeHandler,
    { provide: MANDATE_REPOSITORY, useClass: PrismaPaymentMandateRepository },
    { provide: PAYMENT_GATEWAY, useClass: PaymentGatewayService },
  ],
  exports: [MANDATE_REPOSITORY, PAYMENT_GATEWAY],
})
export class PaymentGatewayModule {}
