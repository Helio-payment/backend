import { RouteConfig, RoutesConfig } from "../../utils/communication.types";
import { BuyRequestDto } from "./dto-request/buy-request.dto";
import { BuyResponseDto } from "./dto-response/buy-response.dto";

interface BuyRoutesInterface extends RoutesConfig {
    BUY: RouteConfig<BuyRequestDto, BuyResponseDto>
}

export const BUY_ROUTES: BuyRoutesInterface = {
    BUY: {
        is_admin: false,
        method: "POST",
        name: "buy",
        req_type: BuyRequestDto,
        res_type: BuyResponseDto,
        sign: false,
        user_relations: {}
    }
};
