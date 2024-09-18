import { Body, Controller, Get, Headers, Post } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { DiscordService } from "./discord-server.service";
import { Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { FilterDiscordServerRequestDto } from "./dto-request/filter-discord-server-request.dto";
import { Handle, HandleMany } from "../../abstract/decorator/controller.decorator";
import { DISCORD_ROUTES } from "./discord-server.types";
import { DiscordServerEntity } from "./discord-server.entity";
import { AuthService } from "../auth/auth.service";
import { UserService } from "../user/user.service";
import { CreateDiscordServerRequestDto } from "./dto-request/create-discord-server-request.dto";
import { DiscordServerResponseDto } from "./dto-response/discord-server-response.dto";

@Controller("discord_server")
export class DiscordServerController extends DefaultController {
    public constructor(
        private readonly discordService: DiscordService,
        userService: UserService,
        authService: AuthService
    ) {
        super(DiscordServerController.name, userService, authService);
    }

    @Get("")
    @HandleMany(DISCORD_ROUTES.GET_DISCORD_SERVERS)
    public async getAllDiscordServers(
        @Headers() headers: any,
        @Body() dto: FilterDiscordServerRequestDto
    ): Promise<Result<[DiscordServerEntity[], number], Exception>> {
        return this.discordService.fetchManyAndCount(dto);
    }

    @Post("")
    @Handle(DISCORD_ROUTES.CREATE)
    public async createDiscordServer(
        @Headers() headers: any,
        @Body() dto: CreateDiscordServerRequestDto
    ): Promise<Result<DiscordServerEntity, Exception>> {
        this.logger.debug("dto " + JSON.stringify(dto));
        return this.discordService.create(dto)
    }
}
