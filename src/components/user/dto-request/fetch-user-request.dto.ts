import { IsDefined, IsEnum, IsString } from "class-validator";

export enum FetchUserRequestType {
    UUID = "uuid",
    DISCORD_ID = "discord_id"
}

export class FetchUserRequestDto {
    @IsDefined()
    @IsEnum(FetchUserRequestType)
    type: FetchUserRequestType;

    @IsDefined()
    @IsString()
    value: string;
}
