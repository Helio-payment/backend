import { DefaultService } from "../../abstract/service/default.service";
import { DiscordServerEntity } from "./discord-server.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FilterDiscordServerRequestDto } from "./dto-request/filter-discord-server-request.dto";
import { Exception } from "../../utils/exception";
import { Err, Ok, Option, Result } from "oxide.ts";
import { CreateDiscordServerRequestDto } from "./dto-request/create-discord-server-request.dto";
import { FetchDiscordServerRequestDto, FetchDiscordServerTypeEnum } from "./dto-request/fetch-discord-server-request.dto";
import { UpdateDiscordServerRequestDto } from "./dto-request/update-discord-server-request.dto";
import { HttpStatus } from "@nestjs/common";
import { SetupDiscordServerRequestDto } from "./dto-request/setup-discord-server-request.dto";
import { ProductEntity } from "../product/product.entity";
import { ProductEnum } from "src/enum/product.enum";
import { DiscordServerRankService } from "./rank/discord-server-rank.service";
import { FetchDiscordServerRankType } from "./rank/dto-request/fetch-discord-server-rank-request.dto";
import { DiscordServerRankEntity } from "./rank/discord-server-rank.entity";

export class DiscordServerService extends DefaultService<DiscordServerEntity> {
    public constructor(
        @InjectRepository(DiscordServerEntity) discordServerRepository: Repository<DiscordServerEntity>,
        private discordServerRankService: DiscordServerRankService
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

    public fetchOne(dto: FetchDiscordServerRequestDto): Promise<Result<Option<DiscordServerEntity>, Exception>> {
        return this.findOne({
            where: {
                uuid: dto.type === FetchDiscordServerTypeEnum.UUID ? dto.value : undefined,
                discord_id: dto.type === FetchDiscordServerTypeEnum.SERVER_ID ? dto.value : undefined,
            },
            relations: {
                rank: true
            }
        })
    }

    public async create(dto: CreateDiscordServerRequestDto): Promise<Result<DiscordServerEntity, Exception>> {
        const res: Result<Option<DiscordServerRankEntity>, Exception> = await this.discordServerRankService.fetch({
            type: FetchDiscordServerRankType.NAME,
            value: "default"
        });

        if (res.isErr())
            return res;
        if (res.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["default not found"]));
        return this.saveOne(new DiscordServerEntity({
            discord_id: dto.discord_id,
            paypal_link: dto.paypal_link ?? undefined,
            products: [new ProductEntity({
                type: ProductEnum.DISCORD_ROLE
            })],
            rank: res.unwrap().unwrap()
        }))
    }

    public async setup(dto: SetupDiscordServerRequestDto): Promise<Result<DiscordServerEntity, Exception>> {
        const res: Result<Option<DiscordServerEntity>, Exception> = await this.fetchOne({
            type: FetchDiscordServerTypeEnum.SERVER_ID,
            value: dto.discord_id
        });

        if (res.isErr())
            return res;
        if (res.unwrap().isSome())
            return Ok(res.unwrap().unwrap());
        return this.create({
            discord_id: dto.discord_id
        });
    }

    public async update(dto: UpdateDiscordServerRequestDto): Promise<Result<DiscordServerEntity, Exception>> {
        const { discord, ...other } = dto;
        const res: Result<Option<DiscordServerEntity>, Exception> = await this.fetchOne(discord);

        if (res.isErr())
            return res;
        if (res.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["discord not found"]));

        const discordEntity: DiscordServerEntity = res.unwrap().unwrap();

        Object.assign(discordEntity, dto);

        return this.saveOne(discordEntity);
    }

    public async save(server: DiscordServerEntity): Promise<Result<DiscordServerEntity, Exception>> {
        return this.saveOne(server);
    }
}
