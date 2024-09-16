import { Controller, Logger, Post } from "@nestjs/common";
import { PaypalService } from "./paypal.service";

@Controller("paypal/webhook")
export class PaypalWebhookController {
    public constructor(
        private paypalService: PaypalService
    ) { }

    @Post("")
    public async paypalWebhook() {
        Logger.warn("Webhook received");
    }
}
