import { Exclude, Expose, Type } from "class-transformer";
import { DiscordServerResponseDto } from "src/components/discord-server/dto-response/discord-server-response.dto";

@Exclude()
export class DiscordRoleProductResponseDto {
    @Expose()
    role_name: string;

    @Expose()
    price: number;

    @Expose()
    duration: number;

    @Expose()
    @Type(() => DiscordServerResponseDto)
    server: DiscordServerResponseDto;
}
