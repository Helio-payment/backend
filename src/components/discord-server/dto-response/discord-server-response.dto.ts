import { Expose } from "class-transformer";

export class DiscordServerResponseDto {
    @Expose()
    uuid: string;

    @Expose()
    discord_id: string;
}
