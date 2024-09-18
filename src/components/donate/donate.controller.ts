import { Body, Controller, Get, Headers, Post } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { UserService } from "../user/user.service";
import { AuthService } from "../auth/auth.service";
import { Handle } from "../../abstract/decorator/controller.decorator";
import { DONATE_ROUTES } from "./donate.type";
import { DonateRequestDto } from "./dto-request/donate-request.dto";
import { Result } from "oxide.ts";
import { DonateResponseDto } from "./dto-response/donate-response.dto";
import { Exception } from "../../utils/exception";
import { DonateService } from "./donate.service";

@Controller("donate")
export class DonateController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private donateService: DonateService
    ) {
        super(DonateController.name, userService, authService);
    }

    @Post("")
    @Handle(DONATE_ROUTES.DONATE)
    public async donate(
        @Headers() headers: any,
        @Body() dto: DonateRequestDto
    ): Promise<Result<DonateResponseDto, Exception>> {
        return this.donateService.donate(dto);
    }
}
