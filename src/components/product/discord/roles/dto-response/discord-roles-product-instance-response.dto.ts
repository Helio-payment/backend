import { Exclude, Expose } from "class-transformer";

@Exclude()
export class DiscordRolesProductInstanceResponseDto {
    @Expose()
    user_id: string;

    @Expose()
    user_from_id: string;

    @Expose()
    server_id: string;

    @Expose()
    role_id: string;

    @Expose()
    expires_at: string;
}
