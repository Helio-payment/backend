import { HttpStatus, Injectable } from "@nestjs/common";
import { BuyRequestDto } from "./dto-request/buy-request.dto";
import { Err, Option, Result } from "oxide.ts";
import { BuyResponseDto } from "./dto-response/buy-response.dto";
import { Exception } from "src/utils/exception";
import { ProductService } from "../product/product.service";
import { ProductEntity } from "../product/product.entity";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";
import { DiscordServerService } from "../discord-server/discord-server.service";
import { PaymentProviderService } from "../payment-provider/payment-provider.service";

@Injectable()
export class BuyService {
    public constructor(
        private productService: ProductService,
        private discordServerService: DiscordServerService,
        private paymentService: PaymentProviderService
    ) { }

    public async buy(dto: BuyRequestDto): Promise<Result<BuyResponseDto, Exception>> {
        const productRes: Result<Option<ProductEntity>, Exception> = await this.productService.fetchOne(dto.product);
        const serverRes: Result<Option<DiscordServerEntity>, Exception> = await this.discordServerService.fetchOne(dto.server);
        
        if (productRes.isErr())
            return productRes;
        if (serverRes.isErr())
            return serverRes;
        if (productRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["product not found"]));
        if (serverRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["server not found"]));

        const product: ProductEntity = productRes.unwrap().unwrap();
        const server: DiscordServerEntity = serverRes.unwrap().unwrap();

        return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, ["Not implemented"]));
    }
}
