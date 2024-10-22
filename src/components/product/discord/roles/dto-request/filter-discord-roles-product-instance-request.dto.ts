import { IsOptional, IsString } from "class-validator";

export class FilterDiscordRolesProductInstanceRequestDto {
    @IsOptional()
    @IsString()
    user_id?: string;

    @IsOptional()
    @IsString()
    server_id?: string;
}
