import { Exclude, Expose } from "class-transformer";

@Exclude()
export class DiscordServerRankResponseDto {
    @Expose()
    name: string;

    @Expose()
    number_of_discord_roles: number;

    @Expose()
    price: number;

    @Expose()
    monthly: boolean;
}
