import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DiscordServerEntity } from "./discord-server.entity";
import { DiscordServerService as DiscordServerService } from "./discord-server.service";
import { DiscordServerController } from "./discord-server.controller";
import { AuthModule } from "../auth/auth.module";
import { UserModule } from "../user/user.module";
import { DiscordServerRankModule } from "./rank/discord-server-rank.module";

@Module({
    imports: [
        TypeOrmModule.forFeature([DiscordServerEntity]),
        AuthModule,
        UserModule,
        DiscordServerRankModule
    ],
    providers: [DiscordServerService],
    controllers: [DiscordServerController],
    exports: [DiscordServerService, DiscordServerRankModule]
})
export class DiscordServerModule {}
