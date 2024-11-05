import { HttpStatus, Injectable } from "@nestjs/common";
import { BuyRequestDto } from "./dto-request/buy-request.dto";
import { Err, Ok, Option, Result } from "oxide.ts";
import { BuyResponseDto } from "./dto-response/buy-response.dto";
import { Exception } from "src/utils/exception";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";
import { DiscordServerService } from "../discord-server/discord-server.service";
import { PaymentProviderService } from "../payment-provider/payment-provider.service";
import { DiscordRoleProductEntity } from "../product/discord/roles/entity/discord-roles-products.entity";
import { DiscordRolesProductService } from "../product/discord/roles/service/discord-roles-product.service";
@Injectable()
export class BuyService {
    public constructor(
        private discordProductService: DiscordRolesProductService,
        private discordServerService: DiscordServerService,
        private paymentService: PaymentProviderService
    ) { }

    public async buy(dto: BuyRequestDto): Promise<Result<BuyResponseDto, Exception>> {
        const productRes: Result<Option<DiscordRoleProductEntity>, Exception> = await this.discordProductService.fetchOne(dto.product);
        const serverRes: Result<Option<DiscordServerEntity>, Exception> = await this.discordServerService.fetchOne(dto.server);
        
        if (productRes.isErr())
            return productRes;
        if (serverRes.isErr())
            return serverRes;
        if (productRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["product not found"]));
        if (serverRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["server not found"]));

        const product: DiscordRoleProductEntity = productRes.unwrap().unwrap();
        const server: DiscordServerEntity = serverRes.unwrap().unwrap();
        const res: Result<string, Exception> = await this.paymentService.buy(dto.type, server, product, dto.user.value, dto.from);

        if (res.isErr())
            return res;
        return Ok({
            price: product.price,
            url: res.unwrap(),
        })
    }
}
