import { HttpStatus, Injectable, Logger } from '@nestjs/common';
import Stripe from 'stripe';
import { AbstractPaymentProvider } from '../payment-provider.abstract';
import { Err, Ok, Option, Result } from 'oxide.ts';
import { Exception } from '../../../utils/exception';
import { DiscordServerEntity } from '../../discord-server/discord-server.entity';
import { DiscordServerService } from '../../discord-server/discord-server.service';
import { CreateStripeOauthRequestDto } from './dto-request/create-stripe-oauth-request.dto';
import { FetchDiscordServerTypeEnum } from '../../discord-server/dto-request/fetch-discord-server-request.dto';
import { DiscordRoleProductEntity } from '../../product/discord/roles/entity/discord-roles-products.entity';
import { DiscordRolesProductService } from '../../product/discord/roles/service/discord-roles-product.service';

@Injectable()
export class StripeService extends AbstractPaymentProvider {
    private readonly stripe: Stripe;
    private logger: Logger = new Logger(StripeService.name);

    public constructor(
        private discordServerService: DiscordServerService,
        private discordRoleProductService: DiscordRolesProductService
    ) {
        super();
        this.stripe = new Stripe(process.env.STRIPE_PRIV_KEY as string);
    }

    public async donateUrl(discordServer: DiscordServerEntity, amount: number): Promise<Result<string, Exception>> {
        if (!discordServer.stripe_id)
            return Err(new Exception(HttpStatus.BAD_REQUEST, ["No stripe link"]));

        const stripePrice: Stripe.Response<Stripe.Price> = await this.stripe.prices.create({
            currency: 'usd',
            unit_amount: amount * 100,
            product_data: {
                name: "donation"
            }
        });
        const session = await this.stripe.checkout.sessions.create({
            line_items: [{
                price: stripePrice.id,
                quantity: 1
            }],
            mode: "payment",
            success_url: `${process.env.PAYMENT_CALLBACK_URL}/payment/success`,
            cancel_url: `${process.env.PAYMENT_CALLBACK_URL}/payment/cancel`,
        })

        return Ok(session.url ?? "url is supposed to be here");
    }

    public async buy(discordServer: DiscordServerEntity, product: DiscordRoleProductEntity, user: string, from: string): Promise<Result<string, Exception>> {
        const session: Stripe.Response<Stripe.Checkout.Session> = await this.stripe.checkout.sessions.create({
            success_url: `${process.env.PAYMENT_CALLBACK_URL}/buy/success`,
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: product.role_name,
                            description: "give this role to an user"
                        },
                        unit_amount: product.price * 100
                    },
                    quantity: 1
                }
            ],
            metadata: {
                discordServer: JSON.stringify(discordServer),
                product: JSON.stringify(product),
                user,
                from
            },
            mode: "payment"
        }, {
            stripeAccount: discordServer.stripe_id,
        })

        return Ok(session.url ?? "url is supposed to be here");
    }

    public async setup(discordServer: DiscordServerEntity, stripe_id: string) {
        const stripeAccount: Stripe.Response<Stripe.Account> = await this.stripe.accounts.create();

        this.logger.verbose("=== account " + JSON.stringify(stripeAccount));
    }

    public async getServerOauth(dto: CreateStripeOauthRequestDto): Promise<Result<string, Exception>> {
        const fetchDiscordRes: Result<Option<DiscordServerEntity>, Exception> = await this.discordServerService.fetchOne(dto.discord_server);

        if (fetchDiscordRes.isErr())
            return fetchDiscordRes;
        if (fetchDiscordRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["Discord server not found"]));
        return Ok(this.stripe.oauth.authorizeUrl({
            client_id: process.env.STRIPE_CLIENT_ID ?? "",
            redirect_uri: `${process.env.PAYMENT_CALLBACK_URL}/stripe/server/verif`,
            response_type: 'code',
            state: fetchDiscordRes.unwrap().unwrap().uuid
        }));
    }

    public async endServerOauth(code: string, discordServerUuid: string): Promise<Result<string, Exception>> {
        const response = await this.stripe.oauth.token({
            grant_type: "authorization_code",
            code,
        });
        const stripeUserId: string | undefined = response.stripe_user_id;

        if (!stripeUserId)
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, ["No stripe user id"]));

        const fetchDiscordRes: Result<Option<DiscordServerEntity>, Exception> = await this.discordServerService.fetchOne({
            type: FetchDiscordServerTypeEnum.UUID,
            value: discordServerUuid
        });

        if (fetchDiscordRes.isErr())
            return fetchDiscordRes;
        if (fetchDiscordRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["Discord server not found"]));

        const discord: DiscordServerEntity = fetchDiscordRes.unwrap().unwrap();

        discord.stripe_id = stripeUserId;

        const updateRes: Result<DiscordServerEntity, Exception> = await this.discordServerService.save(discord);

        if (updateRes.isErr())
            return updateRes;
        return Ok("ok");
    }

    public async handlePaymentSuccess(body: any): Promise<string> {
        const discordServer: DiscordServerEntity = JSON.parse(body.data.object.metadata["discordServer"]);
        const product: DiscordRoleProductEntity = JSON.parse(body.data.object.metadata["product"]);
        const user: string = body.data.object.metadata["user"];
        const from: string = body.data.object.metadata["from"];

        this.logger.log(JSON.stringify(body.data.object.metadata));
        await this.discordRoleProductService.addToUser(discordServer, product, user, from);
        return "OK";
    }
}
