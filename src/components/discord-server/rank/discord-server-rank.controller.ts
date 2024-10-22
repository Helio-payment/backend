import { Body, Controller, Post } from "@nestjs/common";
import { DefaultController } from "src/abstract/controller/default.controller.abstract";
import { DiscordServerRankService } from "./discord-server-rank.service";
import { UserService } from "src/components/user/user.service";
import { AuthService } from "src/components/auth/auth.service";
import { CreateDiscordServerRankRequestDto } from "./dto-request/create-discord-server-rank-request.dto";
import { DiscordServerRankResponseDto } from "./dto-response/discord-server-rank-response.dto";
import { Result } from "oxide.ts";
import { DiscordServerRankEntity } from "./discord-server-rank.entity";
import { Exception } from "src/utils/exception";
import { plainToInstance } from "class-transformer";

@Controller("discord_server/rank")
export class DiscordServerRankController extends DefaultController {
    public constructor(
        private readonly discordRankService: DiscordServerRankService,
        userService: UserService,
        authService: AuthService
    ) {
        super(DiscordServerRankController.name, userService, authService);
    }

    @Post()
    public async create(
        @Body() dto: CreateDiscordServerRankRequestDto
    ): Promise<DiscordServerRankResponseDto> {
        const res: Result<DiscordServerRankEntity, Exception> = await this.discordRankService.create(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(DiscordServerRankResponseDto, res.unwrap());
    }
}
