import { HttpStatus, Injectable } from "@nestjs/common";
import { DefaultService } from "../../../../../abstract/service/default.service";
import { DiscordRoleProductEntity } from "../entity/discord-roles-products.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FilterDiscordRolesProductRequestDto } from "../dto-request/filter-discord-roles-products-request.dto";
import { Err, Ok, Option, Result } from "oxide.ts";
import { Exception } from "../../../../../utils/exception";
import { CreateDiscordRolesProductRequestDto } from "../dto-request/create-discord-roles-products-request.dto";
import { ProductService } from "../../../product.service";
import { ProductEntity } from "../../../product.entity";
import { ProductEnum } from "../../../../../enum/product.enum";
import { DiscordServerEntity } from "../../../../discord-server/discord-server.entity";
import { DiscordServerService } from "../../../../discord-server/discord-server.service";
import { FetchDiscordRolesProductRequestDto, FetchDiscordRolesProductType } from "../dto-request/fetch-discord-roles-product-request.dto";
import { DiscordService } from "src/components/discord/discord.service";
import { DiscordRolesProductInstanceService } from "./discord-roles-product-instance.service";
import { DiscordRoleProductInstanceEntity } from "../entity/discord-roles-products-instance.entity";

@Injectable()
export class DiscordRolesProductService extends DefaultService<DiscordRoleProductEntity> {
    public constructor(
        @InjectRepository(DiscordRoleProductEntity) discordRoleProductRepository: Repository<DiscordRoleProductEntity>,
        private productService: ProductService,
        private discordServerService: DiscordServerService,
        private discordService: DiscordService,
        private discordRolesProductInstanceService: DiscordRolesProductInstanceService
    ) {
        super(DiscordRolesProductService.name, discordRoleProductRepository)
    }

    public async fetchManyAndCount(
        dto: FilterDiscordRolesProductRequestDto
    ): Promise<Result<[DiscordRoleProductEntity[], number], Exception>> {
        const { order, order_column, page, size, ...data} = dto;
        return this.findManyAndCount({
            where: data,
            ...this.formatFilterRequest(dto)
        })
    }

    public async fetchOne(dto: FetchDiscordRolesProductRequestDto): Promise<Result<Option<DiscordRoleProductEntity>, Exception>> {
        return this.findOne({
            where: {
                role_name: dto.type === FetchDiscordRolesProductType.NAME ? dto.value : undefined,
                uuid: dto.type === FetchDiscordRolesProductType.UUID ? dto.value : undefined,
            }
        })
    }

    public async create(dto: CreateDiscordRolesProductRequestDto): Promise<Result<DiscordRoleProductEntity, Exception>> {
        const discordServer: Result<Option<DiscordServerEntity>, Exception> = await this.discordServerService.fetchOne(dto.server);

        if (discordServer.isErr())
            return discordServer;
        if (discordServer.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["discord server isn't found"]));

        const productRes: Result<Option<ProductEntity>, Exception> = await this.productService.fetchOne({
            server: dto.server,
            type: ProductEnum.DISCORD_ROLE
        });

        if (productRes.isErr())
            return productRes;
        if (productRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["discord role product isn't found"]));

        const roleRes: Result<Option<DiscordRoleProductEntity>, Exception> = await this.findOne({
            where: {
                server: {
                    uuid: discordServer.unwrap().unwrap().uuid
                },
                role_name: dto.role_name
            }
        });

        if (roleRes.isErr())
            return roleRes;
        if (roleRes.unwrap().isSome())
            return Err(new Exception(HttpStatus.BAD_REQUEST, ["discord role already exists"]));

        const discordCreateRes: Result<string, Exception> = await this.discordService.createRole({
            name: dto.role_name
        }, discordServer.unwrap().unwrap().discord_id);

        if (discordCreateRes.isErr())
            return discordCreateRes;
        return this.saveOne(new DiscordRoleProductEntity({
            duration: dto.duration,
            price: dto.price,
            product: productRes.unwrap().unwrap(),
            role_name: dto.role_name,
            server: discordServer.unwrap().unwrap(),
            discord_id: discordCreateRes.unwrap()
        }))
    }

    public async addToUser(discord: DiscordServerEntity, product: DiscordRoleProductEntity, user: string, from: string): Promise<Result<void, Exception>> {
        let expires_at: Date = new Date();

        expires_at.setMinutes(expires_at.getMinutes() + product.duration);

        const res: Result<string, Exception> = await this.discordService.addRoleToUser(discord.discord_id, user, product.discord_id);

        if (res.isErr())
            return res;

        const instanceRes: Result<DiscordRoleProductInstanceEntity, Exception>
            = await this.discordRolesProductInstanceService.create(new DiscordRoleProductInstanceEntity({
                user_id: user,
                user_from_id: from,
                role_id: product.discord_id,
                server_id: discord.discord_id,
                expires_at,
            }));

        if (instanceRes.isErr())
            return instanceRes;
        return Ok(undefined);
    }
}
