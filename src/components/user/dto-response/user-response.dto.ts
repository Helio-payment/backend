import { Exclude, Expose } from "class-transformer";

@Exclude()
export class UserResponseDto {
    @Expose()
    uuid: string;

    @Expose()
    discord_id: string;
}
