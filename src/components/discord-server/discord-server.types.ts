import { RouteConfig, RoutesConfig } from "src/utils/communication.types";
import { FilterDiscordServerRequestDto } from "./dto-request/filter-discord-server-request.dto";
import { FilterDiscordServerResponseDto } from "./dto-response/filter-discord-server-response.dto";

interface DiscordServerRoutesInterface extends RoutesConfig {
    GET_DISCORD_SERVERS: RouteConfig<FilterDiscordServerRequestDto, FilterDiscordServerResponseDto>
}

export const DISCORD_ROUTES: DiscordServerRoutesInterface = {
    GET_DISCORD_SERVERS: {
        name: "discord_servers",
        method: "GET",
        is_admin: true,
        sign: true,
        req_type: FilterDiscordServerRequestDto,
        res_type: FilterDiscordServerResponseDto,
        user_relations: {}
    }
};
