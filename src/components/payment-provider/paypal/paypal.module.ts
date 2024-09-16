import { Module } from "@nestjs/common";
import { PaypalService } from "./paypal.service";
import { PaypalWebhookController } from "./webhook.controller";

@Module({
    imports: [],
    providers: [PaypalService],
    exports: [PaypalService],
    controllers: [PaypalWebhookController]
})
export class PaypalModule {}
