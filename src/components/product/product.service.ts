import { DefaultService } from "../../abstract/service/default.service";
import { ProductEntity } from "./product.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateProductRequestDto } from "./dto-request/create-product-request.dto";
import { UserEntity } from "../user/user.entity";
import { Err, Ok, Option, Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { DiscordServerService } from "../discord-server/discord-server.service";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";
import { HttpStatus } from "@nestjs/common";
import { FilterProductRequestDto } from "./dto-request/filter-product-request.dto";
import { FetchDiscordServerTypeEnum } from "../discord-server/dto-request/fetch-discord-server-request.dto";
import { FetchProductRequestDto } from "./dto-request/fetch-product-request.dto";
import { ProductEnum } from "../../enum/product.enum";

export class ProductService extends DefaultService<ProductEntity> {
    public constructor(
        @InjectRepository(ProductEntity) productRepository: Repository<ProductEntity>,
        private readonly discordServerService: DiscordServerService
    ) {
        super(ProductService.name, productRepository);
    }

    public async create(
        user: UserEntity,
        dto: CreateProductRequestDto
    ): Promise<Result<ProductEntity, Exception>> {
        const discordRes: Result<Option<DiscordServerEntity>, Exception> = await this.discordServerService.fetchOne(dto.server);

        if (discordRes.isErr())
            return discordRes;
        if (discordRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["discord server not found"]));

        const productRes: Result<Option<ProductEntity>, Exception> = await this.findOne({
            where: {
                server: {
                    uuid: dto.server.type === FetchDiscordServerTypeEnum.UUID ? dto.server.value : undefined,
                    discord_id: dto.server.type === FetchDiscordServerTypeEnum.SERVER_ID ? dto.server.value : undefined,
                },
                type: ProductEnum.DISCORD_ROLE
            }
        })

        if (productRes.isErr())
            return productRes;
        if (productRes.unwrap().isSome())
            return Err(new Exception(HttpStatus.BAD_REQUEST, ["the product already exists"]));

        return this.saveOne(new ProductEntity({
            type: dto.type,
            server: discordRes.unwrap().unwrap()
        }));
    }

    public async fetchMany(dto: FilterProductRequestDto): Promise<Result<[ProductEntity[], number], Exception>> {
        return this.findManyAndCount({
            where: {
                server: {
                    uuid: dto.discord_server.type === FetchDiscordServerTypeEnum.UUID ? dto.discord_server.value : undefined,
                    discord_id: dto.discord_server.type === FetchDiscordServerTypeEnum.SERVER_ID ? dto.discord_server.value : undefined
                }
            },
            relations: {
                server: true
            },
            ...this.formatFilterRequest(dto)
        })
    }

    public async fetchOne(dto: FetchProductRequestDto): Promise<Result<Option<ProductEntity>, Exception>> {
        return this.findOne({
            where: {
                type: dto.type,
                server: {
                    uuid: dto.server.type === FetchDiscordServerTypeEnum.UUID ? dto.server.value : undefined,
                    discord_id: dto.server.type === FetchDiscordServerTypeEnum.SERVER_ID ? dto.server.value : undefined,
                }
            }
        })
    }
}
