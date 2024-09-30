import { Type } from "class-transformer";
import { IsDefined, IsEnum, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";
import { FetchDiscordServerRequestDto } from "../../discord-server/dto-request/fetch-discord-server-request.dto";
import { ProductEnum } from "src/enum/product.enum";

export class CreateProductRequestDto {
    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    server: FetchDiscordServerRequestDto;

    @IsDefined()
    @IsEnum(ProductEnum)
    type: ProductEnum;
}
