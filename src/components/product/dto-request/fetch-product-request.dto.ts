import { Type } from "class-transformer";
import { IsDefined, IsEnum } from "class-validator";
import { FetchDiscordServerRequestDto } from "src/components/discord-server/dto-request/fetch-discord-server-request.dto";
import { ProductEnum } from "src/enum/product.enum";

export class FetchProductRequestDto {
    @IsDefined()
    @IsEnum(ProductEnum)
    type: ProductEnum;

    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    server: FetchDiscordServerRequestDto;
}
