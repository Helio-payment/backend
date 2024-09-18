import { IsEnum, IsOptional, IsUUID } from "class-validator";
import { AbstractFilterRequestDto } from "../../../abstract/dto-request/filter-request.dto.abstract";

export enum FilterDiscordServerEnum {
    UUID = "uuid"
}

export class FilterDiscordServerRequestDto extends AbstractFilterRequestDto {
    @IsEnum(FilterDiscordServerEnum)
    order_column: FilterDiscordServerEnum = FilterDiscordServerEnum.UUID;

    @IsUUID("4")
    @IsOptional()
    uuid?: string;
}
