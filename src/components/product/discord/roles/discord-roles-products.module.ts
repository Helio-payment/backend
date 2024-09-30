import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DiscordRoleProductEntity } from "./discord-roles-products.entity";
import { UserModule } from "../../../user/user.module";
import { AuthModule } from "../../../auth/auth.module";
import { DiscordRolesProductsController } from "./discord-roles-product.controller";
import { DiscordRolesProductService } from "./discord-roles-product.service";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            DiscordRoleProductEntity
        ]),
        UserModule,
        AuthModule
    ],
    controllers: [DiscordRolesProductsController],
    providers: [DiscordRolesProductService]    
})
export class DiscordRolesProductsModule {}
