import { Exclude, Expose, Type } from "class-transformer";

@Exclude()
export class BuyResponseDto {
    @Expose()
    price: number;

    @Expose()
    url: string;
}
