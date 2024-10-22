import { Injectable } from "@nestjs/common";
import { DefaultService } from "src/abstract/service/default.service";
import { DiscordServerRankEntity } from "./discord-server-rank.entity";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { DiscordServerService } from "../discord-server.service";
import { CreateDiscordServerRankRequestDto } from "./dto-request/create-discord-server-rank-request.dto";
import { Option, Result } from "oxide.ts";
import { Exception } from "src/utils/exception";
import { FetchDiscordServerRankRequestDto } from "./dto-request/fetch-discord-server-rank-request.dto";

@Injectable()
export class DiscordServerRankService extends DefaultService<DiscordServerRankEntity> {
    public constructor(
        @InjectRepository(DiscordServerRankEntity) discordServerRepository: Repository<DiscordServerRankEntity>,
    ) {
        super(DiscordServerService.name, discordServerRepository)
    }

    public async create(dto: CreateDiscordServerRankRequestDto): Promise<Result<DiscordServerRankEntity, Exception>> {
        return this.saveOne(new DiscordServerRankEntity(dto));
    }

    public async fetch(dto: FetchDiscordServerRankRequestDto): Promise<Result<Option<DiscordServerRankEntity>, Exception>> {
        return this.findOne({
            where: {
                name: dto.value
            }
        })
    }
}
