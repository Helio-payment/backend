import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { DefaultController } from "src/abstract/controller/default.controller.abstract";
import { UserService } from "../user/user.service";
import { AuthService } from "../auth/auth.service";
import { BuyRequestDto } from "./dto-request/buy-request.dto";
import { BuyService } from "./buy.service";
import { Result } from "oxide.ts";
import { BuyResponseDto } from "./dto-response/buy-response.dto";
import { Exception } from "src/utils/exception";

@Controller("buy")
export class BuyController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private readonly buyService: BuyService
    ) {
        super(BuyController.name, userService, authService);
    }
    
    @Post()
    public async buy(
        @Body() dto: BuyRequestDto
    ): Promise<BuyResponseDto> {
        const res: Result<BuyResponseDto, Exception> = await this.buyService.buy(dto)

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return res.unwrap();
    }

    @Get("/success")
    public async buySuccess(
        @Query() dto: any
    ): Promise<string> {
        this.logger.log(JSON.stringify(dto));
        return "str"
    }
}
