import { IsEnum, IsOptional, IsString, IsUUID } from "class-validator";
import { AbstractFilterRequestDto } from "../../../../../abstract/dto-request/filter-request.dto.abstract";
import { Type } from "class-transformer";

export enum FilterDiscordRolesProductEnum {
    UUID = "uuid",
    EXPIRES_AT = "expiresAt"
}

export class FilterDiscordRolesProductRequestDto extends AbstractFilterRequestDto {
    @IsOptional()
    @IsEnum(FilterDiscordRolesProductEnum)
    order_column: FilterDiscordRolesProductEnum = FilterDiscordRolesProductEnum.UUID;

    @IsOptional()
    @IsUUID('4')
    uuid: string;

    @IsOptional()
    @IsString()
    role_name: string;

    @IsOptional()
    @IsString()
    user_id: string;

    @IsOptional()
    @Type(() => FilterDiscordRolesProductRequestDto)
    server: FilterDiscordRolesProductRequestDto;
}
