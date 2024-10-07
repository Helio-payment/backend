import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DiscordRoleProductEntity } from "./discord-roles-products.entity";
import { UserModule } from "../../../user/user.module";
import { AuthModule } from "../../../auth/auth.module";
import { DiscordRolesProductsController } from "./discord-roles-product.controller";
import { DiscordRolesProductService } from "./discord-roles-product.service";
import { ProductModule } from "../../product.module";
import { DiscordServerModule } from "../../../discord-server/discord-server.module";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            DiscordRoleProductEntity
        ]),
        UserModule,
        AuthModule,
        ProductModule,
        DiscordServerModule
    ],
    controllers: [DiscordRolesProductsController],
    providers: [DiscordRolesProductService],
    exports: [DiscordRolesProductService]
})
export class DiscordRolesProductsModule {}
