import { Type } from "class-transformer";
import { IsDefined } from "class-validator";
import { FetchDiscordServerRequestDto } from "src/components/discord-server/dto-request/fetch-discord-server-request.dto";

export class CreateStripeOauthRequestDto {
    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    discord_server: FetchDiscordServerRequestDto
}
