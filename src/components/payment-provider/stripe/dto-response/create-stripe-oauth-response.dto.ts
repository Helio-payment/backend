import { Exclude, Expose } from "class-transformer";

@Exclude()
export class CreateStripeOauthResponseDto {
    @Expose()
    url: string;
}
