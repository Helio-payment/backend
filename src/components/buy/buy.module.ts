import { Module } from "@nestjs/common";
import { UserModule } from "../user/user.module";
import { AuthModule } from "../auth/auth.module";
import { BuyService } from "./buy.service";
import { BuyController } from "./buy.controller";
import { ProductModule } from "../product/product.module";
import { DiscordServerModule } from "../discord-server/discord-server.module";
import { PaymentProviderModule } from "../payment-provider/payment-provider.module";
import { DiscordRolesProductsModule } from "../product/discord/roles/discord-roles-products.module";

@Module({
    imports: [
        UserModule,
        AuthModule,
        ProductModule,
        DiscordServerModule,
        PaymentProviderModule,
        DiscordRolesProductsModule
    ],
    providers: [BuyService],
    controllers: [BuyController]
})
export class BuyModule {}
