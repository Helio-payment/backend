import { HttpStatus, Injectable } from "@nestjs/common";
import { DonateRequestDto, PaymentProvider } from "./dto-request/donate-request.dto";
import { Err, Ok, Result } from "oxide.ts";
import { DonateResponseDto } from "./dto-response/donate-response.dto";
import { Exception } from "../../utils/exception";
import { StripeService } from "../payment-provider/stripe/stripe.service";
import { PaypalService } from "../payment-provider/paypal/paypal.service";

@Injectable()
export class DonateService {
    public constructor(
        private stripeService: StripeService,
        private paypalService: PaypalService
    ) { }

    private async getDonateUrl(provider: PaymentProvider, amount: number): Promise<Result<string, Exception>> {
        switch (provider) {
            case PaymentProvider.PAYPAL:
                return this.paypalService.donateUrl(amount);
            case PaymentProvider.STRIPE:
                return this.stripeService.donateUrl(amount);
            default:
                return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, ["provider not found"]));
        }
    }

    public async donate(dto: DonateRequestDto): Promise<Result<DonateResponseDto, Exception>> {
        const urlRes: Result<string, Exception> = await this.getDonateUrl(dto.provider, dto.amount);

        if (urlRes.isErr())
            return urlRes;
        return Ok({ url: urlRes.unwrap() });
    }
}
