import { Type } from "class-transformer";
import { IsDefined, IsEnum, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";
import { FetchDiscordServerRequestDto } from "src/components/discord-server/dto-request/fetch-discord-server-request.dto";

export enum PaymentProvider {
    STRIPE = "stripe",
    PAYPAL = "paypal"
}

export class DonateRequestDto {
    @IsDefined()
    @IsEnum(PaymentProvider)
    provider: PaymentProvider;

    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    discord_server: FetchDiscordServerRequestDto;

    @IsDefined()
    @IsNumber()
    @Min(1)
    amount: number;
}
