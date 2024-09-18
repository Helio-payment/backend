import { Body, Controller, Headers, Post } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { UserService } from "../user/user.service";
import { AuthService } from "../auth/auth.service";
import { Handle, HandleMany } from "../../abstract/decorator/controller.decorator";
import { PRODUCT_ROUTES } from "./product.type";
import { CreateProductDto } from "./dto-request/create-product-request.dto";
import { Result } from "oxide.ts";
import { ProductEntity } from "./product.entity";
import { Exception } from "../../utils/exception";
import { ProductService } from "./product.service";
import { UserEntity } from "../user/user.entity";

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
    @Handle(PRODUCT_ROUTES.CREATE)
    public async createProduct(
        @Headers() headers: any,
        @Body() dto: CreateProductDto,
        user: UserEntity
    ): Promise<Result<ProductEntity, Exception>> {
        return this.productService.create(user, dto);
    }
}
