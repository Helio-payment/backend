import { IsDefined, IsEnum, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export enum PaymentProvider {
    STRIPE = "stripe",
    PAYPAL = "paypal"
}

export class DonateRequestDto {
    @IsDefined()
    @IsEnum(PaymentProvider)
    provider: PaymentProvider;

    @IsDefined()
    @IsString()
    @IsNotEmpty()
    discord_id: string;

    @IsDefined()
    @IsNumber()
    @Min(1)
    amount: number;
}
