import { Controller, Logger, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { DefaultController } from "../../../abstract/controller/default.controller.abstract";

@Controller("stripe/webhook")
export class StripeWebhookController extends DefaultController {
    @Post()
    public async stripeWebhook(
        @Req() req: Request,
        @Res() res: Response
    ) {
        try {
            switch (req.body.type) {
                case "payment_intent.succeeded":
                    Logger.log("payment_intent.succeeded");
                    break;
                case "payment_intent.payment_failed":
                    Logger.log("payment_intent.payment_failed");
                    break;
                default:
                    break;
            }
            res.status(200).send();
        } catch (err: any) {
            Logger.error(err as string)
        }
    }
}
