import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DiscordServerEntity } from "./discord-server.entity";
import { DiscordServerService as DiscordServerService } from "./discord-server.service";
import { DiscordServerController } from "./discord-server.controller";
import { AuthModule } from "../auth/auth.module";
import { UserModule } from "../user/user.module";
import { StripeModule } from "../payment-provider/stripe/stripe.module";

@Module({
    imports: [TypeOrmModule.forFeature([DiscordServerEntity]), AuthModule, UserModule, StripeModule],
    providers: [DiscordServerService],
    controllers: [DiscordServerController],
    exports: [DiscordServerService]
})
export class DiscordServerModule {}
