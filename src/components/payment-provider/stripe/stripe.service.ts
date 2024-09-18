import { Injectable, Logger } from '@nestjs/common';
import Stripe from 'stripe';
import { AbstractPaymentProvider } from '../payment-provider.service';
import { Ok, Result } from 'oxide.ts';
import { Exception } from '../../../utils/exception';

@Injectable()
export class StripeService extends AbstractPaymentProvider {
    private readonly stripe: Stripe;
    private logger: Logger = new Logger(StripeService.name);

    public constructor() {
        super();
        this.stripe = new Stripe(process.env.STRIPE_PRIV_KEY as string);
    }

    public async donateUrl(amount: number): Promise<Result<string, Exception>> {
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
}
