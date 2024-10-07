import { RouteConfig, RoutesConfig } from "../../../utils/communication.types";
import { CreateStripeOauthResponseDto } from "./dto-response/create-stripe-oauth-response.dto";
import { CreateStripeOauthRequestDto } from "./dto-request/create-stripe-oauth-request.dto";

interface StripeRoutesInterface extends RoutesConfig {
    SERVER_OAUTH: RouteConfig<CreateStripeOauthRequestDto, CreateStripeOauthResponseDto>
}

export const STRIPE_ROUTES: StripeRoutesInterface = {
    SERVER_OAUTH: {
        is_admin: false,
        method: "POST",
        name: "stripe/server/oauth",
        req_type: CreateStripeOauthRequestDto,
        res_type: CreateStripeOauthResponseDto,
        sign: false,
        user_relations: {}
    }
};
