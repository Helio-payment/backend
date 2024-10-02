import { Exclude, Expose, Type } from "class-transformer";
import { ProductResponseDto } from "src/components/product/dto-response/product-response.dto";
import { UserResponseDto } from "src/components/user/dto-response/user-response.dto";

@Exclude()
export class BuyResponseDto {
    @Expose()
    @Type(() => ProductResponseDto)
    product: ProductResponseDto;

    @Expose()
    price: number;

    @Expose()
    @Type(() => UserResponseDto)
    user: UserResponseDto;
}
