import { Body, Controller, Get, Post, Query, ValidationPipe } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { UserService } from "../user/user.service";
import { AuthService } from "../auth/auth.service";
import { CreateProductRequestDto } from "./dto-request/create-product-request.dto";
import { Result } from "oxide.ts";
import { ProductEntity } from "./product.entity";
import { Exception } from "../../utils/exception";
import { ProductService } from "./product.service";
import { UserEntity } from "../user/user.entity";
import { ProductResponseDto } from "./dto-response/product-response.dto";
import { plainToInstance } from "class-transformer";
import { FilterProductResponseDto } from "./dto-response/filter-product-response.dto";
import { FilterProductRequestDto } from "./dto-request/filter-product-request.dto";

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
        @Body() dto: CreateProductRequestDto,
        user: UserEntity
    ): Promise<ProductResponseDto> {
        const res: Result<ProductEntity, Exception> = await this.productService.create(user, dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(ProductResponseDto, res.unwrap());
    }

    @Get()
    public async getProducts(
        @Query() dto: FilterProductRequestDto
    ): Promise<FilterProductResponseDto> {
        dto = await new ValidationPipe().transform(dto, { type: 'body', metatype: FilterProductRequestDto })

        this.logger.debug("dto = " + JSON.stringify(dto));
        const res: Result<[ProductEntity[], number], Exception> = await this.productService.fetchMany(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();

        const [data, count] = res.unwrap();

        return plainToInstance(FilterProductResponseDto, { data, count });
    }
}
    