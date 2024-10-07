import { Type } from "class-transformer";
import { IsDefined, IsEnum } from "class-validator";
import { FetchDiscordServerRequestDto } from "src/components/discord-server/dto-request/fetch-discord-server-request.dto";
import { PaymentProvider } from "src/components/donate/dto-request/donate-request.dto";
import { FetchDiscordRolesProductRequestDto } from "src/components/product/discord/roles/dto-request/fetch-discord-roles-product-request.dto";
import { FetchProductRequestDto } from "src/components/product/dto-request/fetch-product-request.dto";
import { FetchUserRequestDto } from "src/components/user/dto-request/fetch-user-request.dto";

export class BuyRequestDto {
    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    server: FetchDiscordServerRequestDto;

    @IsDefined()
    @Type(() => FetchDiscordRolesProductRequestDto)
    product: FetchDiscordRolesProductRequestDto;

    @IsDefined()
    @Type(() => FetchUserRequestDto)
    user: FetchUserRequestDto;

    @IsDefined()
    @IsEnum(PaymentProvider)
    type: PaymentProvider;
}
