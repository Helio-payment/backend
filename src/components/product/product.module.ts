import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductEntity } from "./product.entity";
import { ProductService } from "./product.service";
import { UserModule } from "../user/user.module";
import { AuthModule } from "../auth/auth.module";
import { ProductController } from "./product.controller";
import { DiscordServerModule } from "../discord-server/discord-server.module";
import { DiscordRolesProductsModule } from "./discord/roles/discord-roles-products.module";

@Module({
    imports: [
        TypeOrmModule.forFeature([ProductEntity]),
        UserModule,
        AuthModule,
        DiscordServerModule,
        DiscordRolesProductsModule
    ],
    providers: [ProductService],
    controllers: [ProductController],
    exports: [DiscordRolesProductsModule]
})
export class ProductModule {}
