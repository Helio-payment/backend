import { Exclude, Expose } from "class-transformer";

@Exclude()
export class DiscordServerResponseDto {
    @Expose()
    uuid: string;

    @Expose()
    discord_id: string;
}
