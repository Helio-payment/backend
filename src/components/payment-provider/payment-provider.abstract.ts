import { Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { ProductEntity } from "../product/product.entity";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";

export abstract class AbstractPaymentProvider {
    public abstract donateUrl(discord: DiscordServerEntity, price: number): Promise<Result<string, Exception>>;
    public abstract buy(discord: DiscordServerEntity, product: ProductEntity): Promise<Result<string, Exception>>;
}
