import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DiscordRoleProductEntity } from "./entity/discord-roles-products.entity";
import { UserModule } from "../../../user/user.module";
import { AuthModule } from "../../../auth/auth.module";
import { DiscordRolesProductsController } from "./discord-roles-product.controller";
import { DiscordRolesProductService } from "./service/discord-roles-product.service";
import { ProductModule } from "../../product.module";
import { DiscordServerModule } from "../../../discord-server/discord-server.module";
import { DiscordModule } from "src/components/discord/discord.module";
import { DiscordRoleProductInstanceEntity } from "./entity/discord-roles-products-instance.entity";
import { DiscordRolesProductInstanceService } from "./service/discord-roles-product-instance.service";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            DiscordRoleProductEntity,
            DiscordRoleProductInstanceEntity
        ]),
        UserModule,
        AuthModule,
        ProductModule,
        DiscordServerModule,
        DiscordModule
    ],
    controllers: [DiscordRolesProductsController],
    providers: [DiscordRolesProductService, DiscordRolesProductInstanceService],
    exports: [DiscordRolesProductService,]
})
export class DiscordRolesProductsModule {}
