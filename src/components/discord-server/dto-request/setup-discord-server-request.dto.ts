import { IsDefined, IsOptional, IsString } from "class-validator";

export class SetupDiscordServerRequestDto {
    @IsDefined()
    @IsString()
    discord_id: string;

    @IsOptional()
    @IsString()
    paypal_link?: string;

    @IsOptional()
    @IsString()
    stripe_id?: string;
}
