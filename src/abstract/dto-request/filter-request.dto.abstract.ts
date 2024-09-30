import { IsEnum, IsInt, IsOptional, Max, Min } from 'class-validator';
import { OrderEnum } from '../../enum/order.enum';

export abstract class AbstractFilterRequestDto {
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(50)
    size?: number = 10;

    @IsOptional()
    @IsInt()
    @Min(0)
    page?: number = 0;

    @IsOptional()
    @IsEnum(OrderEnum)
    order?: OrderEnum = OrderEnum.DESC;

    abstract order_column?: string;
}
