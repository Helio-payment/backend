import { Injectable } from "@nestjs/common";
import { DefaultService } from "../../../../abstract/service/default.service";
import { DiscordRoleProductEntity } from "./discord-roles-products.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FilterDiscordRolesProductRequestDto } from "./dto-request/filter-discord-roles-products-request.dto";
import { Result } from "oxide.ts";
import { Exception } from "../../../../utils/exception";

@Injectable()
export class DiscordRolesProductService extends DefaultService<DiscordRoleProductEntity> {
    public constructor(
        @InjectRepository(DiscordRoleProductEntity) discordRoleProductRepository: Repository<DiscordRoleProductEntity>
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
}
