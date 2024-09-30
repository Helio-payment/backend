import { Exclude, Expose, Type } from "class-transformer";
import { DiscordServerResponseDto } from "src/components/discord-server/dto-response/discord-server-response.dto";

@Exclude()
export class ProductResponseDto {
    @Expose()
    uuid: string;

    @Expose()
    type: string;

    @Expose()
    @Type(() => DiscordServerResponseDto)
    server: DiscordServerResponseDto;
}
