import { Module } from "@nestjs/common";
import { UserModule } from "../user/user.module";
import { AuthModule } from "../auth/auth.module";
import { DonateController } from "./donate.controller";
import { PaymentProviderModule } from "../payment-provider/payment-provider.module";
import { DiscordServerModule } from "../discord-server/discord-server.module";

@Module({
    imports: [UserModule, AuthModule, PaymentProviderModule, DiscordServerModule],
    controllers: [DonateController],
    providers: []
})
export class DonateModule {}
