import { RouteConfig, RoutesConfig } from "../../../../utils/communication.types";
import { CreateDiscordRolesProductRequestDto } from "./dto-request/create-discord-roles-products-request.dto";
import { DiscordRoleProductResponseDto } from "./dto-response/discord-role-product-response.dto";
import { FilterDiscordRolesProductRequestDto } from "./dto-request/filter-discord-roles-products-request.dto";
import { FilterProductResponseDto } from "../../dto-response/filter-product-response.dto";
import { FetchDiscordServerRequestDto } from "src/components/discord-server/dto-request/fetch-discord-server-request.dto";

interface DiscordRolesProductRoutesInterface extends RoutesConfig {
    CREATE: RouteConfig<CreateDiscordRolesProductRequestDto, DiscordRoleProductResponseDto>;
    GET_DISCORD_ROLES: RouteConfig<FilterDiscordRolesProductRequestDto, FilterProductResponseDto>;
    GET_DISCORD_ROLE: RouteConfig<FetchDiscordServerRequestDto, DiscordRoleProductResponseDto>;
}

export const DISCORD_ROLES_PRODUCT_TYPE: DiscordRolesProductRoutesInterface = {
    CREATE: {
        is_admin: false,
        method: "POST",
        name: "product/discord/roles",
        req_type: CreateDiscordRolesProductRequestDto,
        res_type: DiscordRoleProductResponseDto,
        sign: false,
        user_relations: {}
    },
    GET_DISCORD_ROLE: {
        is_admin: false,
        method: "GET",
        name: "product/discord/roles/:server/:name",
        req_type: FetchDiscordServerRequestDto,
        res_type: DiscordRoleProductResponseDto,
        sign: false,
        user_relations: {}
    },
    GET_DISCORD_ROLES: {
        is_admin: false,
        method: "GET",
        name: "product/discord/roles",
        req_type: FilterDiscordRolesProductRequestDto,
        res_type: FilterProductResponseDto,
        sign: false,
        user_relations: {}
    }
};
