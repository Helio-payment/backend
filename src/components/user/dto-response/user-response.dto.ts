import { Expose } from "class-transformer";

export class UserResponseDto {
    @Expose()
    uuid: string;

    @Expose()
    discord_id: string;
}
