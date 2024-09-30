import { Type } from "class-transformer";
import { IsDefined, IsNumber, IsString, Min } from "class-validator";
import { FetchDiscordServerRequestDto } from "src/components/discord-server/dto-request/fetch-discord-server-request.dto";

export class CreateDiscordRolesProductRequestDto {
    @IsDefined()
    @IsString()
    role_name: string;

    @IsDefined()
    @IsNumber()
    price: number;

    @IsDefined()
    @IsNumber()
    @Min(1)
    duration: number;

    @IsDefined()
    @Type(() => FetchDiscordServerRequestDto)
    server: FetchDiscordServerRequestDto;
}
