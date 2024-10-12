import { Module } from "@nestjs/common";
import { StripeService } from "./stripe.service";
import { StripeWebhookController } from "./webhook.controller";
import { DiscordServerModule } from "../../discord-server/discord-server.module";
import { AuthModule } from "../../auth/auth.module";
import { UserModule } from "../../user/user.module";
import { StripeController } from "./stripe.controller";
import { DiscordRolesProductsModule } from "src/components/product/discord/roles/discord-roles-products.module";

@Module({
    imports: [DiscordServerModule, DiscordRolesProductsModule, UserModule, AuthModule],
    providers: [StripeService],
    controllers: [StripeWebhookController, StripeController],
    exports: [StripeService]
})
export class StripeModule {}
