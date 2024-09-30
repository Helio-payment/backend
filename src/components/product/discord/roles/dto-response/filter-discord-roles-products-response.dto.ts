import { Exclude, Expose, Type } from "class-transformer";
import { AbstractFilterResponseDto } from "../../../../../abstract/dto-response/filter-response.dto.abstract";
import { DiscordRoleProductResponseDto } from "./discord-role-product-response.dto";

@Exclude()
export class FilterDiscordRolesProductResponseDto extends AbstractFilterResponseDto<DiscordRoleProductResponseDto> {
    @Expose()
    count: number;

    @Expose()
    @Type(() => DiscordRoleProductResponseDto)
    data: DiscordRoleProductResponseDto[];
}
