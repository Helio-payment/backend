import { Result } from "oxide.ts";
import { Exception } from "../../utils/exception";

export abstract class AbstractPaymentProvider {
    public abstract donateUrl(price: number): Promise<Result<string, Exception>>;
}
