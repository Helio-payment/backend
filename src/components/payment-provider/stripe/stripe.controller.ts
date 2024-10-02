import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { DefaultController } from "src/abstract/controller/default.controller.abstract";
import { AuthService } from "src/components/auth/auth.service";
import { UserService } from "src/components/user/user.service";
import { StripeService } from "./stripe.service";
import { CreateStripeOauthRequestDto } from "./dto-request/create-stripe-oauth-request.dto";
import { Exception } from "src/utils/exception";
import { Result } from "oxide.ts";
import { plainToInstance } from "class-transformer";
import { CreateStripeOauthResponseDto } from "./dto-response/create-stripe-oauth-response.dto";

@Controller("stripe")
export class StripeController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private stripeService: StripeService
    ) {
        super(StripeController.name, userService, authService);
    }

    @Post("/server/oauth")
    public async getOauth(
        @Body() dto: CreateStripeOauthRequestDto
    ): Promise<CreateStripeOauthResponseDto> {
        const res: Result<string, Exception> = await this.stripeService.getServerOauth(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return plainToInstance(CreateStripeOauthResponseDto, {
            url: res.unwrap()
        });
    }

    @Get("/server/verif")
    public async verif(
        @Query("code") code: string,
        @Query("discord_server") discord_server: string
    ): Promise<string> {
        const res: Result<string, Exception> = await this.stripeService.endServerOauth(code, discord_server);

        if (res.isErr())
            throw res.unwrapErr().toHttpException();
        return res.unwrap();
    }
}
