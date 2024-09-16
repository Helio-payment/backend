import { HttpStatus, Injectable } from "@nestjs/common";
import { AbstractPaymentProvider } from "../payment-provider.service";
import { Err, Result } from "oxide.ts";
import { Exception } from "src/utils/exception";

@Injectable()
export class PaypalService extends AbstractPaymentProvider {
    public async donateUrl(price: number): Promise<Result<string, Exception>> {
        return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, ["Not implemented"]));
    }
}
