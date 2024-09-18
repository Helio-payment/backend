import { Body, Controller, Get, Headers, Post } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { UserService } from "../user/user.service";
import { AuthService } from "../auth/auth.service";
import { DonateRequestDto } from "./dto-request/donate-request.dto";
import { Result } from "oxide.ts";
import { DonateResponseDto } from "./dto-response/donate-response.dto";
import { Exception } from "../../utils/exception";
import { DonateService } from "./donate.service";
import { plainToInstance } from "class-transformer";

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
    public async donate(
        @Body() dto: DonateRequestDto
    ): Promise<DonateResponseDto> {
        const res: Result<DonateResponseDto, Exception> = await this.donateService.donate(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(DonateResponseDto, res.unwrap());
    }
}
