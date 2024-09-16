import { RouteConfig, RoutesConfig } from "src/utils/communication.types";
import { CreateUserRequestDto } from "./dto-request/create-user-request.dto";
import { UserResponseDto } from "./dto-response/user-response.dto";

interface UserRoutesInterface extends RoutesConfig {
    CREATE: RouteConfig<CreateUserRequestDto, UserResponseDto>
}

export const USER_ROUTES: UserRoutesInterface = {
    CREATE: {
        is_admin: false,
        method: "POST",
        name: "create user",
        req_type: CreateUserRequestDto,
        res_type: UserResponseDto,
        sign: false,
        user_relations: {}
    }
};
