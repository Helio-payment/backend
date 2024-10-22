import { Body, Controller, Get, HttpStatus, NotFoundException, Param, Post, Query } from "@nestjs/common";
import { DefaultController } from "../../../../../abstract/controller/default.controller.abstract";
import { AuthService } from "../../../../auth/auth.service";
import { UserService } from "../../../../user/user.service";
import { DiscordRolesProductService } from "../service/discord-roles-product.service";
import { FilterDiscordRolesProductRequestDto } from "../dto-request/filter-discord-roles-products-request.dto";
import { Option, Result } from "oxide.ts";
import { DiscordRoleProductEntity } from "../entity/discord-roles-products.entity";
import { Exception } from "../../../../../utils/exception";
import { plainToInstance } from "class-transformer";
import { CreateDiscordRolesProductRequestDto } from "../dto-request/create-discord-roles-products-request.dto";
import { DiscordRoleProductResponseDto } from "../dto-response/discord-role-product-response.dto";
import { FilterDiscordRolesProductResponseDto } from "../dto-response/filter-discord-roles-products-response.dto";
import { FetchDiscordServerTypeEnum } from "../../../../discord-server/dto-request/fetch-discord-server-request.dto";
import { FetchDiscordRolesProductType } from "../dto-request/fetch-discord-roles-product-request.dto";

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

    @Get("/:server/:name")
    public async getDiscordRole(
        @Param("server") server_id: string,
        @Param("name") name: string
    ): Promise<DiscordRoleProductResponseDto> {
        const res: Result<Option<DiscordRoleProductEntity>, Exception> = await this.discordRolesServices.fetchOne({
            server: {
                type: FetchDiscordServerTypeEnum.SERVER_ID,
                value: server_id
            },
            type: FetchDiscordRolesProductType.NAME,
            value: name
        });

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        if (res.unwrap().isNone())
            throw new NotFoundException("role isn't found");
        return plainToInstance(DiscordRoleProductResponseDto, res.unwrap().unwrap());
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
