import { IsDefined, IsEnum, IsString } from "class-validator";

export enum FetchDiscordRolesProductType {
    NAME = "name",
    UUID = "uuid"
}

export class FetchDiscordRolesProductRequestDto {
    @IsDefined()
    @IsEnum(FetchDiscordRolesProductType)
    type: FetchDiscordRolesProductType;

    @IsDefined()
    @IsString()
    value: string;
}