import { HttpStatus, Injectable } from "@nestjs/common";
import { DefaultService } from "../../../../abstract/service/default.service";
import { DiscordRoleProductEntity } from "./discord-roles-products.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FilterDiscordRolesProductRequestDto } from "./dto-request/filter-discord-roles-products-request.dto";
import { Err, Option, Result } from "oxide.ts";
import { Exception } from "../../../../utils/exception";
import { CreateDiscordRolesProductRequestDto } from "./dto-request/create-discord-roles-products-request.dto";
import { ProductService } from "../../product.service";
import { ProductEntity } from "../../product.entity";
import { ProductEnum } from "src/enum/product.enum";
import { DiscordServerEntity } from "src/components/discord-server/discord-server.entity";
import { DiscordServerService } from "src/components/discord-server/discord-server.service";

@Injectable()
export class DiscordRolesProductService extends DefaultService<DiscordRoleProductEntity> {
    public constructor(
        @InjectRepository(DiscordRoleProductEntity) discordRoleProductRepository: Repository<DiscordRoleProductEntity>,
        private productService: ProductService,
        private discordServerService: DiscordServerService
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
        return this.saveOne(new DiscordRoleProductEntity({
            duration: dto.duration,
            price: dto.price,
            product: productRes.unwrap().unwrap(),
            role_name: dto.role_name,
            server: discordServer.unwrap().unwrap()
        }))
    }
}
