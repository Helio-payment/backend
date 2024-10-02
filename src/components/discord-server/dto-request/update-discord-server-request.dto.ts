import { IsDefined, IsOptional, IsString, IsUrl } from "class-validator";
import { FetchDiscordServerRequestDto } from "./fetch-discord-server-request.dto";
import { Type } from "class-transformer";

export class UpdateDiscordServerRequestDto {
    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    discord: FetchDiscordServerRequestDto;

    @IsOptional()
    @IsString()
    @IsUrl()
    paypal_link?: string;

    @IsOptional()
    @IsString()
    stripe_id?: string;
}
