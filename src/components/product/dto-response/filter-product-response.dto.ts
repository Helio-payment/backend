import { Exclude, Expose, Type } from "class-transformer";
import { AbstractFilterResponseDto } from "../../../abstract/dto-response/filter-response.dto.abstract";
import { ProductResponseDto } from "./product-response.dto";

@Exclude()
export class FilterProductResponseDto extends AbstractFilterResponseDto<ProductResponseDto> {
    @Expose()
    count: number;

    @Expose()
    @Type(() => ProductResponseDto)
    data: ProductResponseDto[];
}
