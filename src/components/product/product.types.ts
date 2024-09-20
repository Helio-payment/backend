import { RouteConfig, RoutesConfig } from "../../utils/communication.types";
import { CreateProductDto } from "./dto-request/create-product-request.dto";
import { ProductResponseDto } from "./dto-response/product-response.dto";

interface ProductRoutesInterface extends RoutesConfig {
    CREATE: RouteConfig<CreateProductDto, ProductResponseDto>
}

export const PRODUCT_ROUTES: ProductRoutesInterface = {
    CREATE: {
        is_admin: false,
        method: "POST",
        name: "create product",
        req_type: CreateProductDto,
        res_type: ProductResponseDto,
        sign: true,
        user_relations: {}
    }
};
