import { Module } from "@nestjs/common";
import { StripeService } from "./stripe.service";
import { StripeWebhookController } from "./webhook.controller";

@Module({
    imports: [],
    providers: [StripeService],
    controllers: [StripeWebhookController],
    exports: [StripeService]
})
export class StripeModule {}
