import { Expose } from "class-transformer";
import { AbstractFilterResponseDto } from "../../../abstract/dto-response/filter-response.dto.abstract";
import { DiscordServerResponseDto } from "./discord-server-response.dto";

export class FilterDiscordServerResponseDto extends AbstractFilterResponseDto<DiscordServerResponseDto> {
    @Expose()
    count: number;

    @Expose()
    data: DiscordServerResponseDto[];
}
