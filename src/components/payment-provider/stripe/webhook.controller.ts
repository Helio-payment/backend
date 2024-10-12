import { Controller, Logger, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { DefaultController } from "../../../abstract/controller/default.controller.abstract";
import { UserService } from "src/components/user/user.service";
import { AuthService } from "src/components/auth/auth.service";
import { StripeService } from "./stripe.service";

@Controller("stripe/webhook")
export class StripeWebhookController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService,
        private stripeService: StripeService
    ) {
        super(StripeWebhookController.name, userService, authService);
    }

    @Post()
    public async stripeWebhook(
        @Req() req: Request,
        @Res() res: Response
    ) {
        try {
            this.logger.log("type " + req.body.type);
            switch (req.body.type) {
                case "checkout.session.completed":
                    return await this.stripeService.handlePaymentSuccess(req.body)
                default:
                    return "Not handled";
            }
        } catch (err: any) {
            Logger.error(err as string)
        }
    }
}
