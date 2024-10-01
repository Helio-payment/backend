import { IsEnum, IsOptional, IsString, IsUUID } from "class-validator";
import { AbstractFilterRequestDto } from "../../../abstract/dto-request/filter-request.dto.abstract";

export enum FilterDiscordServerEnum {
    UUID = "uuid"
}

export class FilterDiscordServerRequestData {
    @IsUUID("4")
    @IsOptional()
    uuid?: string;

    @IsString()
    @IsOptional()
    discord_id?: string;
}

export class FilterDiscordServerRequestDto extends AbstractFilterRequestDto {
    @IsEnum(FilterDiscordServerEnum)
    @IsOptional()
    order_column?: FilterDiscordServerEnum = FilterDiscordServerEnum.UUID;

    @IsUUID("4")
    @IsOptional()
    uuid?: string;

    @IsString()
    @IsOptional()
    discord_id?: string;
}
