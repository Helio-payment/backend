import { IsDefined, IsString } from "class-validator";

export class SetupDiscordServerRequestDto {
    @IsDefined()
    @IsString()
    discord_id: string;
}
