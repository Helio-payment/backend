import { Exclude, Expose, Type } from "class-transformer";
import { DiscordRolesProductInstanceResponseDto } from "./discord-roles-product-instance-response.dto";

@Exclude()
export class FilterDiscordRolesProductInstanceResponseDto {
    @Expose()
    @Type(() => DiscordRolesProductInstanceResponseDto)
    data: DiscordRolesProductInstanceResponseDto[];

    @Expose()
    count: number;
}
