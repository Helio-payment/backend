import { Type } from "class-transformer";
import { IsDefined, IsEnum, IsString } from "class-validator";
import { FetchDiscordServerRequestDto } from "../../discord-server/dto-request/fetch-discord-server-request.dto";
import { PaymentProvider } from "../../donate/dto-request/donate-request.dto";
import { FetchDiscordRolesProductRequestDto } from "../../product/discord/roles/dto-request/fetch-discord-roles-product-request.dto";
import { FetchUserRequestDto } from "../../user/dto-request/fetch-user-request.dto";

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

    @IsDefined()
    @IsString()
    from: string;
}
