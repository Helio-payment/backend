import { Controller, Get, Query } from "@nestjs/common";
import { DefaultController } from "../../../../abstract/controller/default.controller.abstract";
import { AuthService } from "../../../auth/auth.service";
import { UserService } from "../../../user/user.service";
import { DiscordRolesProductService } from "./discord-roles-product.service";
import { FilterDiscordRolesProductRequestDto } from "./dto-request/filter-discord-roles-products-request.dto";
import { FilterProductResponseDto } from "../../dto-response/filter-product-response.dto";
import { Result } from "oxide.ts";
import { DiscordRoleProductEntity } from "./discord-roles-products.entity";
import { Exception } from "../../../../utils/exception";
import { plainToInstance } from "class-transformer";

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
    ): Promise<FilterProductResponseDto> {
        const res: Result<[DiscordRoleProductEntity[], number], Exception> = await this.discordRolesServices.fetchManyAndCount(dto);

        if (res.isErr())
            throw res.unwrapErr();

        const [data, count] = res.unwrap();

        return plainToInstance(FilterProductResponseDto, { data, count });
    }
}
