import { Type } from "class-transformer";
import { IsDefined, IsEnum, IsString } from "class-validator";
import { FetchDiscordServerRequestDto } from "src/components/discord-server/dto-request/fetch-discord-server-request.dto";

export enum FetchDiscordRolesProductType {
    NAME = "name",
    UUID = "uuid"
}

export class FetchDiscordRolesProductRequestDto {
    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    server: FetchDiscordServerRequestDto;

    @IsDefined()
    @IsEnum(FetchDiscordRolesProductType)
    type: FetchDiscordRolesProductType;

    @IsDefined()
    @IsString()
    value: string;
}