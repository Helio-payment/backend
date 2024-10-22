import { IsDefined, IsOptional, IsString, IsUrl } from "class-validator";
import { SetupDiscordServerRequestDto } from "./setup-discord-server-request.dto";

export class CreateDiscordServerRequestDto extends SetupDiscordServerRequestDto {
    @IsOptional()
    @IsString()
    @IsUrl()
    paypal_link?: string;

    @IsDefined()
    @IsString()
    discord_id: string;

    @IsOptional()
    @IsString()
    stripe_id?: string;
}
