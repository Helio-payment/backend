import { Module } from "@nestjs/common";
import { DiscordRolesProductsModule } from "./roles/discord-roles-products.module";

@Module({
    imports: [DiscordRolesProductsModule],
    exports: [DiscordRolesProductsModule]
})
export class DiscordProductsModule {}
