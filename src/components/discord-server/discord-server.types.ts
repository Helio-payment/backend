import { RouteConfig, RoutesConfig } from "../../utils/communication.types";
import { FilterDiscordServerRequestDto } from "./dto-request/filter-discord-server-request.dto";
import { FilterDiscordServerResponseDto } from "./dto-response/filter-discord-server-response.dto";
import { CreateDiscordServerRequestDto } from "./dto-request/create-discord-server-request.dto";
import { DiscordServerResponseDto } from "./dto-response/discord-server-response.dto";

interface DiscordServerRoutesInterface extends RoutesConfig {
    GET_DISCORD_SERVERS: RouteConfig<FilterDiscordServerRequestDto, FilterDiscordServerResponseDto>,
    CREATE: RouteConfig<CreateDiscordServerRequestDto, DiscordServerResponseDto>
}

export const DISCORD_ROUTES: DiscordServerRoutesInterface = {
    GET_DISCORD_SERVERS: {
        name: "discord_server",
        method: "GET",
        is_admin: true,
        sign: true,
        req_type: FilterDiscordServerRequestDto,
        res_type: FilterDiscordServerResponseDto,
        user_relations: {}
    },
    CREATE: {
        name: "discord_server",
        method: "POST",
        is_admin: false,
        sign: false,
        req_type: CreateDiscordServerRequestDto,
        res_type: DiscordServerResponseDto,
        user_relations: {}
    }
};
