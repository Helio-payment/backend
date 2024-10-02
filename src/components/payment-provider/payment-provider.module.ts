import { Module } from "@nestjs/common";
import { StripeModule } from "./stripe/stripe.module";
import { PaypalModule } from "./paypal/paypal.module";
import { PaymentProviderService } from "./payment-provider.service";
import { StripeController } from "./stripe/stripe.controller";
import { UserModule } from "../user/user.module";
import { AuthModule } from "../auth/auth.module";

@Module({
    imports: [StripeModule, PaypalModule, UserModule, AuthModule],
    providers: [PaymentProviderService],
    controllers:[StripeController],
    exports: [StripeModule, PaypalModule, PaymentProviderService]
})
export class PaymentProviderModule {}
