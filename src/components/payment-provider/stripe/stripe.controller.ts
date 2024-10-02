import { Body, Controller, Get, Post } from "@nestjs/common";
import { DefaultController } from "src/abstract/controller/default.controller.abstract";
import { AuthService } from "src/components/auth/auth.service";
import { UserService } from "src/components/user/user.service";
import { StripeService } from "./stripe.service";

@Controller("stripe")
export class StripeController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private stripeService: StripeService
    ) {
        super(StripeController.name, userService, authService);
    }

    @Post("/oauth")
    public async getOauth() {
        return this.stripeService.getOauth();
    }

    @Post("/verif")
    public async verif(
        @Body() body: any
    ) {
        this.logger.verbose(JSON.stringify(body));
        return "ok";
    }
}