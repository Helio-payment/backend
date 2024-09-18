import { Body, Controller, Post } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { UserService } from "../user/user.service";
import { AuthService } from "../auth/auth.service";
import { CreateProductDto } from "./dto-request/create-product-request.dto";
import { Result } from "oxide.ts";
import { ProductEntity } from "./product.entity";
import { Exception } from "../../utils/exception";
import { ProductService } from "./product.service";
import { UserEntity } from "../user/user.entity";
import { ProductResponseDto } from "./dto-response/product-response.dto";
import { plainToInstance } from "class-transformer";

@Controller("product")
export class ProductController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private readonly productService: ProductService
    ) {
        super(ProductController.name, userService, authService);
    }

    @Post()
    public async createProduct(
        @Body() dto: CreateProductDto,
        user: UserEntity
    ): Promise<ProductResponseDto> {
        const res: Result<ProductEntity, Exception> = await this.productService.create(user, dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(ProductResponseDto, res.unwrap());
    }
}
