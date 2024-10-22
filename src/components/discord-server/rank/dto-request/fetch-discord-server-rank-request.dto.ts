import { IsBoolean, IsDefined, IsEnum, IsNumber, IsString, Min } from "class-validator";

export enum FetchDiscordServerRankType {
    NAME = "name"
}

export class FetchDiscordServerRankRequestDto {
    @IsDefined()
    @IsEnum(FetchDiscordServerRankType)
    type: FetchDiscordServerRankType;

    @IsDefined()
    @IsString()
    value: string;
}
