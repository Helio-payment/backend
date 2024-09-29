import { Exclude, Expose } from "class-transformer";

@Exclude()
export class DiscordRoleProductResponseDto {
    @Expose()
    userId: string;

    @Expose()
    guildId: string;

    @Expose()
    roleName: string;

    @Expose()
    expiresAt: string;
}
