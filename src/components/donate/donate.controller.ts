import { Body, Controller, Get, Headers, NotFoundException, Post } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { UserService } from "../user/user.service";
import { AuthService } from "../auth/auth.service";
import { DonateRequestDto } from "./dto-request/donate-request.dto";
import { Option, Result } from "oxide.ts";
import { DonateResponseDto } from "./dto-response/donate-response.dto";
import { Exception } from "../../utils/exception";
import { plainToInstance } from "class-transformer";
import { PaymentProviderService } from "../payment-provider/payment-provider.service";
import { DiscordServerService } from "../discord-server/discord-server.service";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";

@Controller("donate")
export class DonateController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private discordService: DiscordServerService,
        private paymentProviderService: PaymentProviderService
    ) {
        super(DonateController.name, userService, authService);
    }

    @Post("")
    public async donate(
        @Body() dto: DonateRequestDto
    ): Promise<DonateResponseDto> {
        const serverRes: Result<Option<DiscordServerEntity>, Exception> = await this.discordService.fetchOne(dto.discord_server);

        if (serverRes.isErr())
            throw serverRes.unwrapErr().toHttpException();
        if (serverRes.unwrap().isNone())
            throw new NotFoundException("Server not found");

        const res: Result<String, Exception> = await this.paymentProviderService.donate(dto.provider, serverRes.unwrap().unwrap(), dto.amount);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(DonateResponseDto, {
            url: res.unwrap()
        });
    }
}
