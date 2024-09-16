import { IsBoolean, IsDefined, IsOptional, IsString } from "class-validator";

export class CreateUserRequestDto {
    @IsDefined()
    @IsString()
    discord_id: string;

    @IsDefined()
    @IsString()
    password: string;

    @IsOptional()
    @IsBoolean()
    is_admin?: boolean;
}
