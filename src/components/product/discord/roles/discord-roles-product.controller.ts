import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { DefaultController } from "../../../../abstract/controller/default.controller.abstract";
import { AuthService } from "../../../auth/auth.service";
import { UserService } from "../../../user/user.service";
import { DiscordRolesProductService } from "./discord-roles-product.service";
import { FilterDiscordRolesProductRequestDto } from "./dto-request/filter-discord-roles-products-request.dto";
import { Result } from "oxide.ts";
import { DiscordRoleProductEntity } from "./discord-roles-products.entity";
import { Exception } from "../../../../utils/exception";
import { plainToInstance } from "class-transformer";
import { CreateDiscordRolesProductRequestDto } from "./dto-request/create-discord-roles-products-request.dto";
import { DiscordRoleProductResponseDto } from "./dto-response/discord-role-product-response.dto";
import { FilterDiscordRolesProductResponseDto } from "./dto-response/filter-discord-roles-products-response.dto";

@Controller("/product/discord/roles")
export class DiscordRolesProductsController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private readonly discordRolesServices: DiscordRolesProductService
    ) {
        super(DiscordRolesProductsController.name, userService, authService)
    }

    @Get()
    public async getAllDiscordRoles(
        @Query() dto: FilterDiscordRolesProductRequestDto
    ): Promise<FilterDiscordRolesProductResponseDto> {
        const res: Result<[DiscordRoleProductEntity[], number], Exception> = await this.discordRolesServices.fetchManyAndCount(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();

        const [data, count] = res.unwrap();

        return plainToInstance(FilterDiscordRolesProductResponseDto, { data, count });
    }

    @Post()
    public async createDiscordRole(
        @Body() dto: CreateDiscordRolesProductRequestDto
    ): Promise<DiscordRoleProductResponseDto> {
        const res: Result<DiscordRoleProductEntity, Exception> = await this.discordRolesServices.create(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(DiscordRoleProductResponseDto, res.unwrap());
    }
}
