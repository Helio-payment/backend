import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductEntity } from "./product.entity";
import { ProductService } from "./product.service";
import { UserModule } from "../user/user.module";
import { AuthModule } from "../auth/auth.module";
import { ProductController } from "./product.controller";

@Module({
    imports: [TypeOrmModule.forFeature([ProductEntity]), UserModule, AuthModule],
    providers: [ProductService],
    controllers: [ProductController]
})
export class ProductModule {}
