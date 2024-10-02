import { Module } from "@nestjs/common";
import { StripeModule } from "./stripe/stripe.module";
import { PaypalModule } from "./paypal/paypal.module";
import { PaymentProviderService } from "./payment-provider.service";

@Module({
    imports: [StripeModule, PaypalModule],
    providers: [PaymentProviderService],
    exports: [StripeModule, PaypalModule, PaymentProviderService]
})
export class PaymentProviderModule {}
