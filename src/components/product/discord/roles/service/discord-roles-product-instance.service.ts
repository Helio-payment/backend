import { Injectable } from "@nestjs/common";
import { DefaultService } from "../../../../../abstract/service/default.service";
import { InjectRepository } from "@nestjs/typeorm";
import { LessThan, Repository } from "typeorm";
import { DiscordRoleProductInstanceEntity } from "../entity/discord-roles-products-instance.entity";
import { Result } from "oxide.ts";
import { Exception } from "src/utils/exception";
import { Cron, CronExpression } from "@nestjs/schedule";
import { DiscordService } from "src/components/discord/discord.service";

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

    @Cron(CronExpression.EVERY_MINUTE)
    private async verifExpires(): Promise<void> {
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

        }
    }
}
