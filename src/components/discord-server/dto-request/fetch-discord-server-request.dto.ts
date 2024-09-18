import { IsDefined, IsEnum, IsString } from "class-validator";

export enum FetchDiscordServerTypeEnum {
    UUID = "uuid",
    SERVER_ID = "discord_id"
}

export class FetchDiscordServerRequestDto {
    @IsDefined()
    @IsEnum(FetchDiscordServerTypeEnum)
    type: FetchDiscordServerTypeEnum

    @IsDefined()
    @IsString()
    value: string;
}
