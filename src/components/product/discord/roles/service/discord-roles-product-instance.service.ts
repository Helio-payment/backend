import { Injectable } from "@nestjs/common";
import { DefaultService } from "../../../../../abstract/service/default.service";
import { InjectRepository } from "@nestjs/typeorm";
import { LessThan, Repository } from "typeorm";
import { DiscordRoleProductInstanceEntity } from "../entity/discord-roles-products-instance.entity";
import { Result } from "oxide.ts";
import { Exception } from "src/utils/exception";
import { Cron, CronExpression } from "@nestjs/schedule";
import { DiscordService } from "src/components/discord/discord.service";
import { FilterDiscordRolesProductInstanceRequestDto } from "../dto-request/filter-discord-roles-product-instance-request.dto";

@Injectable()
export class DiscordRolesProductInstanceService extends DefaultService<DiscordRoleProductInstanceEntity> {
    public constructor(
        @InjectRepository(DiscordRoleProductInstanceEntity) discordRoleProductRepository: Repository<DiscordRoleProductInstanceEntity>,
        private discordService: DiscordService
    ) {
        super(DiscordRolesProductInstanceService.name, discordRoleProductRepository)
    }

    public async create(entity: DiscordRoleProductInstanceEntity): Promise<Result<DiscordRoleProductInstanceEntity, Exception>> {
        return this.saveOne(entity);
    }

    public async filter(dto: FilterDiscordRolesProductInstanceRequestDto): Promise<Result<[DiscordRoleProductInstanceEntity[], number], Exception>> {
        return this.findManyAndCount({
            where: {
                user_from_id: dto.user_id,
                server_id: dto.server_id
            }
        })
    }

    @Cron(CronExpression.EVERY_MINUTE)
    private async verifExpires(): Promise<void> {
        this.logger.verbose("verifExpires " + JSON.stringify({ expires_at: LessThan(new Date()) }));
        const res: Result<[DiscordRoleProductInstanceEntity[], number], Exception> = await this.findManyAndCount({
            where: {
                expires_at: LessThan(new Date())
            }
        });

        if (res.isErr()) {
            this.logger.error(res.unwrapErr());
            return;
        }

        const [roles, number] = res.unwrap();

        for (const role of roles) {
            const removeRes: Result<void, Exception> = await this.discordService.removeRole(role.user_id, role.server_id, role.role_id);

            if (removeRes.isErr()) {
                this.logger.error(res.unwrapErr());
                break;
            }

            const deleteRes: Result<DiscordRoleProductInstanceEntity, Exception> = await this.deleteOne(role);

            if (removeRes.isErr()) {
                this.logger.error(res.unwrapErr());
                break;
            }
        }
    }
}
