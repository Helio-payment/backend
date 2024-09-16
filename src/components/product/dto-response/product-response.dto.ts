import { Exclude, Expose } from "class-transformer";

@Exclude()
export class ProductResponseDto {
    @Expose()
    uuid: string;

    @Expose()
    price: number;

    @Expose()
    name: string;
}
