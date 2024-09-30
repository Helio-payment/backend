import { Body, Controller, Get, Headers, HttpStatus, Param, Post, Put, Query } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { DiscordServerService } from "./discord-server.service";
import { None, Ok, Option, Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { FilterDiscordServerRequestDto } from "./dto-request/filter-discord-server-request.dto";
import { DiscordServerEntity } from "./discord-server.entity";
import { AuthService } from "../auth/auth.service";
import { UserService } from "../user/user.service";
import { CreateDiscordServerRequestDto } from "./dto-request/create-discord-server-request.dto";
import { FilterDiscordServerResponseDto } from "./dto-response/filter-discord-server-response.dto";
import { plainToInstance } from "class-transformer";
import { DiscordServerResponseDto } from "./dto-response/discord-server-response.dto";
import { FetchDiscordServerTypeEnum } from "./dto-request/fetch-discord-server-request.dto";
import { UpdateDiscordServerRequestDto } from "./dto-request/update-discord-server-request.dto";
import { SetupDiscordServerRequestDto } from "./dto-request/setup-discord-server-request.dto";

@Controller("discord_server")
export class DiscordServerController extends DefaultController {
    public constructor(
        private readonly discordService: DiscordServerService,
        userService: UserService,
        authService: AuthService
    ) {
        super(DiscordServerController.name, userService, authService);
    }

    @Get("")
    public async getAllDiscordServers(
        @Query() dto: FilterDiscordServerRequestDto
    ): Promise<FilterDiscordServerResponseDto> {
        const res: Result<[DiscordServerEntity[], number], Exception> = await this.discordService.fetchManyAndCount(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        
        const [data, count] = res.unwrap();

        return plainToInstance(FilterDiscordServerResponseDto, { data, count });
    }

    @Get(":id")
    public async getDiscord(
        @Param("id") id: string,
        @Query("type") type: string
    ): Promise<DiscordServerResponseDto> {
        const res: Result<Option<DiscordServerEntity>, Exception> = await this.discordService.fetchOne({
            type: type === FetchDiscordServerTypeEnum.SERVER_ID ? FetchDiscordServerTypeEnum.SERVER_ID : FetchDiscordServerTypeEnum.UUID,
            value: id
        })

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        if (res.unwrap().isNone())
            throw new Exception(HttpStatus.NOT_FOUND, ["server not found"]).toHttpException();
        return plainToInstance(DiscordServerResponseDto, res.unwrap().unwrap());
    }

    @Post("")
    public async createDiscordServer(
        @Body() dto: CreateDiscordServerRequestDto
    ): Promise<DiscordServerResponseDto> {
        const res: Result<DiscordServerEntity, Exception> = await this.discordService.create(dto)

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(DiscordServerResponseDto, res.unwrap());
    }

    @Post("/setup")
    public async setupDiscordServer(
        @Body() dto: SetupDiscordServerRequestDto
    ): Promise<DiscordServerResponseDto> {
        const res: Result<DiscordServerEntity, Exception> = await this.discordService.setup(dto)

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(DiscordServerResponseDto, res.unwrap());
    }

    @Put("")
    public async updateDiscordServer(
        @Body() dto: UpdateDiscordServerRequestDto
    ): Promise<DiscordServerResponseDto> {
        const res: Result<DiscordServerEntity, Exception> = await this.discordService.update(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException()
        return plainToInstance(DiscordServerResponseDto, res.unwrap());
    }
}
