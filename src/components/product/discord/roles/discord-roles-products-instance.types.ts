import { RouteConfig, RoutesConfig } from "../../../../utils/communication.types";
import { FilterDiscordRolesProductInstanceRequestDto } from "./dto-request/filter-discord-roles-product-instance-request.dto";
import { FilterDiscordRolesProductInstanceResponseDto } from "./dto-response/filter-discord-roles-product-instance-response.dto";

interface DiscordRolesProductInstanceRoutesInterface extends RoutesConfig {
    GET: RouteConfig<FilterDiscordRolesProductInstanceRequestDto, FilterDiscordRolesProductInstanceResponseDto>
}

export const DISCORD_ROLES_PRODUCT_INSTANCE_TYPE: DiscordRolesProductInstanceRoutesInterface = {
    GET: {
        is_admin: false,
        method: "GET",
        name: "product/discord/roles/instance",
        req_type: FilterDiscordRolesProductInstanceRequestDto,
        res_type: FilterDiscordRolesProductInstanceResponseDto,
        sign: false,
        user_relations: {}
    }
};
