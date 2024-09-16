import { Module } from "@nestjs/common";
import { UserModule } from "../user/user.module";
import { AuthModule } from "../auth/auth.module";
import { DonateService } from "./donate.service";
import { DonateController } from "./donate.controller";
import { PaymentProviderModule } from "../payment-provider/payment-provider.module";

@Module({
    imports: [UserModule, AuthModule, PaymentProviderModule],
    controllers: [DonateController],
    providers: [DonateService]
})
export class DonateModule {}
