import { RouteConfig, RoutesConfig } from "../../utils/communication.types";
import { DonateRequestDto } from "./dto-request/donate-request.dto";
import { DonateResponseDto } from "./dto-response/donate-response.dto";

interface DonateRoutesInterface extends RoutesConfig {
    DONATE: RouteConfig<DonateRequestDto, DonateResponseDto>
}

export const DONATE_ROUTES: DonateRoutesInterface = {
    DONATE: {
        is_admin: false,
        method: "POST",
        name: "donate",
        req_type: DonateRequestDto,
        res_type: DonateResponseDto,
        sign: false,
        user_relations: {}
    }
};
