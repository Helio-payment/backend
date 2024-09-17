import { DefaultService } from "src/abstract/service/default.service";
import { DiscordServerEntity } from "./discord-server.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, ReturningStatementNotSupportedError } from "typeorm";
import { FilterDiscordServerRequestDto } from "./dto-request/filter-discord-server-request.dto";
import { FilterDiscordServerResponseDto } from "./dto-response/filter-discord-server-response.dto";
import { Exception } from "src/utils/exception";
import { Result } from "oxide.ts";
import { CreateDiscordServerRequestDto } from "./dto-request/create-discord-server-request.dto";

export class DiscordService extends DefaultService<DiscordServerEntity> {
    public constructor(
        @InjectRepository(DiscordServerEntity) discordServerRepository: Repository<DiscordServerEntity>
    ) {
        super(DiscordService.name, discordServerRepository)
    }

    public fetchManyAndCount(dto: FilterDiscordServerRequestDto): Promise<Result<[DiscordServerEntity[], number], Exception>> {
        return this.findManyAndCount({
            where: {
                uuid: dto.uuid ?? undefined
            },
            ...this.formatFilterRequest(dto)
        })
    }

    public create(dto: CreateDiscordServerRequestDto): Promise<Result<DiscordServerEntity, Exception>> {
        return this.saveOne(new DiscordServerEntity({
            server_id: dto.server_id,
            paypal_link: dto.paypal_link ?? undefined
        }))
    }
}
