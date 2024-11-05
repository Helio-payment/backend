import { Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { ProductEntity } from "../product/product.entity";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";
import { DiscordRoleProductEntity } from "../product/discord/roles/entity/discord-roles-products.entity";

export abstract class AbstractPaymentProvider {
    public abstract donateUrl(discord: DiscordServerEntity, price: number): Promise<Result<string, Exception>>;
    public abstract buy(discord: DiscordServerEntity, product: DiscordRoleProductEntity, user_uuid: string, from: string): Promise<Result<string, Exception>>;
}
