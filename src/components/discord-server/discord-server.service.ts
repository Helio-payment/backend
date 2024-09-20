import { DefaultService } from "../../abstract/service/default.service";
import { DiscordServerEntity } from "./discord-server.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FilterDiscordServerRequestDto } from "./dto-request/filter-discord-server-request.dto";
import { Exception } from "../../utils/exception";
import { Option, Result } from "oxide.ts";
import { CreateDiscordServerRequestDto } from "./dto-request/create-discord-server-request.dto";
import { FetchDiscordServerRequestDto, FetchDiscordServerTypeEnum } from "./dto-request/fetch-discord-server-request.dto";

export class DiscordServerService extends DefaultService<DiscordServerEntity> {
    public constructor(
        @InjectRepository(DiscordServerEntity) discordServerRepository: Repository<DiscordServerEntity>
    ) {
        super(DiscordServerService.name, discordServerRepository)
    }

    public fetchManyAndCount(dto: FilterDiscordServerRequestDto): Promise<Result<[DiscordServerEntity[], number], Exception>> {
        this.logger.debug("fetchManyAndCount")
        return this.findManyAndCount({
            where: {
                uuid: dto.uuid || undefined
            },
            ...this.formatFilterRequest(dto)
        })
    }

    public fetch(dto: FetchDiscordServerRequestDto): Promise<Result<Option<DiscordServerEntity>, Exception>> {
        return this.findOne({
            where: {
                uuid: dto.type === FetchDiscordServerTypeEnum.UUID ? dto.value : undefined,
                discord_id: dto.type === FetchDiscordServerTypeEnum.SERVER_ID ? dto.value : undefined,
            }
        })
    }

    public create(dto: CreateDiscordServerRequestDto): Promise<Result<DiscordServerEntity, Exception>> {
        return this.saveOne(new DiscordServerEntity({
            discord_id: dto.discord_id,
            paypal_link: dto.paypal_link ?? undefined
        }))
    }
}
