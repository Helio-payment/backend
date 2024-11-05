import { Injectable } from "@nestjs/common";
import { StripeService } from "./stripe/stripe.service";
import { PaypalService } from "./paypal/paypal.service";
import { PaymentProvider } from "../donate/dto-request/donate-request.dto";
import { ProductEntity } from "../product/product.entity";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";
import { Result } from "oxide.ts";
import { Exception } from "src/utils/exception";
import { DiscordRoleProductEntity } from "../product/discord/roles/entity/discord-roles-products.entity";

@Injectable()
export class PaymentProviderService {
    public constructor(
        private stripe: StripeService,
        private paypal: PaypalService
    ) { }

    public async donate(
        provider: PaymentProvider,
        discord: DiscordServerEntity,
        amount: number
    ): Promise<Result<string, Exception>> {
        switch (provider) {
            case PaymentProvider.PAYPAL:
                return this.paypal.donateUrl(discord, amount);
            case PaymentProvider.STRIPE:
                return this.stripe.donateUrl(discord, amount);
        }
    }

    public async buy(
        provider: PaymentProvider,
        discord: DiscordServerEntity,
        product: DiscordRoleProductEntity,
        user_id: string,
        from: string
    ): Promise<Result<string, Exception>> {
        switch (provider) {
            case PaymentProvider.PAYPAL:
                return this.paypal.buy(discord, product, user_id, from);
            case PaymentProvider.STRIPE:
                return this.stripe.buy(discord, product, user_id, from);
        }
    }
}
