import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DiscordServerRankEntity } from "./discord-server-rank.entity";
import { DiscordServerRankService } from "./discord-server-rank.service";
import { DiscordServerRankController } from "./discord-server-rank.controller";
import { UserModule } from "src/components/user/user.module";
import { AuthModule } from "src/components/auth/auth.module";

@Module({
    imports: [
        TypeOrmModule.forFeature([DiscordServerRankEntity]),
        UserModule,
        AuthModule
    ],
    providers: [DiscordServerRankService],
    controllers: [DiscordServerRankController],
    exports: [DiscordServerRankService]
})
export class DiscordServerRankModule {}
