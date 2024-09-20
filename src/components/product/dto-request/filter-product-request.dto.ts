import { Type } from "class-transformer";
import { IsDefined, IsEnum, IsOptional, IsString, ValidateNested } from "class-validator";
import { AbstractFilterRequestDto } from "../../../abstract/dto-request/filter-request.dto.abstract";
import { FetchDiscordServerRequestDto } from "../../discord-server/dto-request/fetch-discord-server-request.dto";

export enum FilterProductOrderEnum {
    UUID = "uuid",
    name = "name",
    price = "price"
}

export class FilterProductRequestDto extends AbstractFilterRequestDto {
    @IsDefined()
    @ValidateNested()
    @Type(() => FetchDiscordServerRequestDto)
    discord_server: FetchDiscordServerRequestDto;

    @IsOptional()
    @IsEnum(FilterProductOrderEnum)
    order_column?: FilterProductOrderEnum = FilterProductOrderEnum.UUID;
}
