import { RouteConfig, RoutesConfig } from "../../utils/communication.types";
import { FilterDiscordServerRequestDto } from "./dto-request/filter-discord-server-request.dto";
import { FilterDiscordServerResponseDto } from "./dto-response/filter-discord-server-response.dto";
import { CreateDiscordServerRequestDto } from "./dto-request/create-discord-server-request.dto";
import { DiscordServerResponseDto } from "./dto-response/discord-server-response.dto";
import { UpdateDiscordServerRequestDto } from "./dto-request/update-discord-server-request.dto";
import { SetupDiscordServerRequestDto } from "./dto-request/setup-discord-server-request.dto";

interface DiscordServerRoutesInterface extends RoutesConfig {
    GET_DISCORD_SERVERS: RouteConfig<FilterDiscordServerRequestDto, FilterDiscordServerResponseDto>;
    GET_DISCORD_SERVER: RouteConfig<undefined, DiscordServerResponseDto>;
    CREATE: RouteConfig<CreateDiscordServerRequestDto, DiscordServerResponseDto>;
    PUT: RouteConfig<UpdateDiscordServerRequestDto, DiscordServerResponseDto>;
    SETUP: RouteConfig<SetupDiscordServerRequestDto, DiscordServerResponseDto>;
}

export const DISCORD_ROUTES: DiscordServerRoutesInterface = {
    GET_DISCORD_SERVERS: {
        name: "discord_server",
        method: "GET",
        is_admin: false,
        sign: false,
        req_type: FilterDiscordServerRequestDto,
        res_type: FilterDiscordServerResponseDto,
        user_relations: {}
    },
    GET_DISCORD_SERVER: {
        name: "discord_server/:id",
        method: "GET",
        is_admin: false,
        sign: false,
        req_type: undefined,
        res_type: DiscordServerResponseDto,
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
    },
    SETUP: {
        name: "discord_server/setup",
        method: "POST",
        is_admin: false,
        sign: false,
        req_type: SetupDiscordServerRequestDto,
        res_type: DiscordServerResponseDto,
        user_relations: {}
    },
    PUT: {
        name: "discord_server",
        method: "PUT",
        is_admin: false,
        sign: false,
        req_type: UpdateDiscordServerRequestDto,
        res_type: DiscordServerResponseDto
    }
};
