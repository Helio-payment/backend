import { Controller, Get, Query } from "@nestjs/common";
import { DefaultController } from "src/abstract/controller/default.controller.abstract";
import { AuthService } from "src/components/auth/auth.service";
import { UserService } from "src/components/user/user.service";
import { FilterDiscordRolesProductInstanceResponseDto } from "../dto-response/filter-discord-roles-product-instance-response.dto";
import { DiscordRolesProductInstanceService } from "../service/discord-roles-product-instance.service";
import { FilterDiscordRolesProductInstanceRequestDto } from "../dto-request/filter-discord-roles-product-instance-request.dto";
import { Exception } from "src/utils/exception";
import { DiscordRoleProductInstanceEntity } from "../entity/discord-roles-products-instance.entity";
import { Result } from "oxide.ts";
import { plainToInstance } from "class-transformer";

@Controller("/product/discord/roles/instance")
export class DiscordRolesProductsInstanceController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private discordRolesProductInstanceService: DiscordRolesProductInstanceService
    ) {
        super(DiscordRolesProductsInstanceController.name, userService, authService);
    }

    @Get()
    public async get(
        @Query() dto: FilterDiscordRolesProductInstanceRequestDto
    ): Promise<FilterDiscordRolesProductInstanceResponseDto> {
        const res: Result<[DiscordRoleProductInstanceEntity[], number], Exception> = await this.discordRolesProductInstanceService.filter(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();

        const [data, count] = res.unwrap();

        return plainToInstance(FilterDiscordRolesProductInstanceResponseDto, { data, count });
    }
}
