import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { IamModule } from "./iam/iam.module";
import { FinancialCoreModule } from "./financial-core/financial-core.module";
import { PaymentGatewayModule } from "./payment-gateway/payment-gateway.module";
import { PrismaModule } from "./prisma/prisma.module";

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), IamModule, FinancialCoreModule, PaymentGatewayModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
