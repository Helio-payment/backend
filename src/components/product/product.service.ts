import { DefaultService } from "../../abstract/service/default.service";
import { ProductEntity } from "./product.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateProductRequestDto } from "./dto-request/create-product-request.dto";
import { UserEntity } from "../user/user.entity";
import { Err, Option, Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { DiscordServerService } from "../discord-server/discord-server.service";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";
import { HttpStatus } from "@nestjs/common";
import { FilterProductRequestDto } from "./dto-request/filter-product-request.dto";
import { FetchDiscordServerTypeEnum } from "../discord-server/dto-request/fetch-discord-server-request.dto";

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
        const res: Result<Option<DiscordServerEntity>, Exception> = await this.discordServerService.fetch(dto.server);

        if (res.isErr())
            return res;
        return this.saveOne(new ProductEntity({
            name: dto.name,
            price: dto.price,
            created_by: user,
            server: res.unwrap().unwrap()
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
            ...this.formatFilterRequest(dto)
        })
    }
}
