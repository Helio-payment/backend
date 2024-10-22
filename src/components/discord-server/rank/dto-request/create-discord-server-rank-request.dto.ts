import { IsBoolean, IsDefined, IsNumber, IsString, Min } from "class-validator";

export class CreateDiscordServerRankRequestDto {
    @IsDefined()
    @IsString()
    name: string;

    @IsDefined()
    @IsNumber()
    @Min(-1)
    number_of_discord_roles: number;

    @IsDefined()
    @IsNumber()
    @Min(0)
    price: number;

    @IsDefined()
    @IsBoolean()
    monthly: boolean;
}
