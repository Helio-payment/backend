import { RouteConfig, RoutesConfig } from "../../utils/communication.types";
import { CreateProductRequestDto } from "./dto-request/create-product-request.dto";
import { FilterProductRequestDto } from "./dto-request/filter-product-request.dto";
import { FilterProductResponseDto } from "./dto-response/filter-product-response.dto";
import { ProductResponseDto } from "./dto-response/product-response.dto";

interface ProductRoutesInterface extends RoutesConfig {
    CREATE: RouteConfig<CreateProductRequestDto, ProductResponseDto>;
    GET_PRODUCTS: RouteConfig<FilterProductRequestDto, FilterProductResponseDto>
}

export const PRODUCT_ROUTES: ProductRoutesInterface = {
    CREATE: {
        is_admin: false,
        method: "POST",
        name: "create product",
        req_type: CreateProductRequestDto,
        res_type: ProductResponseDto,
        sign: true,
        user_relations: {}
    },
    GET_PRODUCTS: {
        is_admin: false,
        method: "POST",
        name: "create product",
        req_type: FilterProductRequestDto,
        res_type: FilterProductResponseDto,
        sign: true,
        user_relations: {}
    }
};
