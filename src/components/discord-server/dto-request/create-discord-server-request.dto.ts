import { IsDefined, IsOptional, IsString, IsUrl } from "class-validator";

export class CreateDiscordServerRequestDto {
    @IsOptional()
    @IsString()
    @IsUrl()
    paypal_link?: string;

    @IsDefined()
    @IsString()
    discord_id: string;
}
