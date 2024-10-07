import { HttpStatus, Injectable, Logger } from "@nestjs/common";
import { AbstractPaymentProvider } from "../payment-provider.abstract";
import { Err, Ok, Result } from "oxide.ts";
import { Exception } from "../../../utils/exception";
import { ProductEntity } from "src/components/product/product.entity";
import { DiscordServerEntity } from "src/components/discord-server/discord-server.entity";
import { DiscordRoleProductEntity } from "src/components/product/discord/roles/discord-roles-products.entity";

@Injectable()
export class PaypalService extends AbstractPaymentProvider {
    private logger: Logger = new Logger(PaypalService.name);

    public async donateUrl(discordServer: DiscordServerEntity, price: number): Promise<Result<string, Exception>> {
        if (!discordServer.paypal_link)
            return Err(new Exception(HttpStatus.BAD_REQUEST, ["No paypal link"]));

        const token = await this.generateAccessToken();
        const payload = {
            intent: "CAPTURE",
            purchase_units: [{
                amount: {
                    currency_code: "USD",
                    value: price.toString()
                },
                payee: {
                    email_address: "sb-ksvkr32713779@business.example.com"
                }
            }]
        }
        const response = await fetch("https://api-m.sandbox.paypal.com/v2/checkout/orders", {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            method: "POST",
            body: JSON.stringify(payload),
        });
    
        try {
            const jsonResponse = await response.json();

            return Ok(jsonResponse.links[1].href);
        } catch (err: any) {
            const errorMessage = await response.text();

            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [errorMessage]))
        }
    }

    private async generateAccessToken(): Promise<any> {
        // To base64 encode your client id and secret using NodeJs
        const BASE64_ENCODED_CLIENT_ID_AND_SECRET = Buffer.from(
            `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
        ).toString("base64");
    
        const request = await fetch(
            "https://api-m.sandbox.paypal.com/v1/oauth2/token",
            {
                method: "POST",
                headers: {
                    Authorization: `Basic ${BASE64_ENCODED_CLIENT_ID_AND_SECRET}`,
                },
                body: new URLSearchParams({
                    grant_type: "client_credentials",
                    response_type: "id_token",
                    intent: "sdk_init",
                }),
            }
        );
        const json = await request.json();
        return json.access_token;
    }

    public async setupWebhook() {
        const url: string = `${process.env.SERVER_URL}/paypal/webhook`;

        this.logger.warn("Setup of paypal webhook " + url);

        const res = await fetch('https://api-m.sandbox.paypal.com/v1/notifications/webhooks', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${await this.generateAccessToken()}`
            },
            body: JSON.stringify({
                url,
                event_types: [
                    {
                        name: "PAYMENT.AUTHORIZATION.CREATED"
                    },
                    {
                        name: "PAYMENT.AUTHORIZATION.VOIDED"
                    },
                    {
                        name: "PAYMENT.CAPTURE.DECLINED"
                    },
                    {
                        name: "PAYMENT.CAPTURE.COMPLETED"
                    },
                    {
                        name: "PAYMENT.CAPTURE.PENDING"
                    },
                    {
                        name: "PAYMENT.CAPTURE.REFUNDED"
                    },
                    {
                        name: "PAYMENT.CAPTURE.REVERSED"
                    }
                ]
            })
        });
        return res.json();
    }

    public async buy(discordServer: DiscordServerEntity, product: DiscordRoleProductEntity): Promise<Result<string, Exception>> {
        if (!discordServer.paypal_link)
            return Err(new Exception(HttpStatus.BAD_REQUEST, ["No paypal link"]));
        return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, ["Not implemented"]));
    }
}
