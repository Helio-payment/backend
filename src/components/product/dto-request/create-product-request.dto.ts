import { Type } from "class-transformer";
import { IsDefined, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";
import { FetchDiscordServerRequestDto } from "src/components/discord-server/dto-request/fetch-discord-server-request.dto";

export class CreateProductRequestDto {
    @IsDefined()
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsDefined()
    @IsNumber()
    @Min(1)
    price: number;

    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    server: FetchDiscordServerRequestDto;
}
