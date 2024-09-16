import { Exclude, Expose } from "class-transformer";

@Exclude()
export class DonateResponseDto {
    @Expose()
    url: string;
}