import { DefaultService } from "../../abstract/service/default.service";
import { UserEntity } from "./user.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Option, Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { FetchUserRequestDto, FetchUserRequestType } from "./dto-request/fetch-user-request.dto";
import { CreateUserRequestDto } from "./dto-request/create-user-request.dto";

export class UserService extends DefaultService<UserEntity> {
    public constructor(
        @InjectRepository(UserEntity) userRepository: Repository<UserEntity>
    ) {
        super(UserService.name, userRepository);
    }

    public async fetchOne(dto: FetchUserRequestDto): Promise<Result<Option<UserEntity>, Exception>> {
        return this.findOne({
            where: {
                uuid: dto.type === FetchUserRequestType.UUID ? dto.value : undefined,
                discord_id: dto.type === FetchUserRequestType.DISCORD_ID ? dto.value : undefined,
            }
        })
    }

    public async create(dto: CreateUserRequestDto): Promise<Result<UserEntity, Exception>> {
        return this.saveOne(new UserEntity({
            discord_id: dto.discord_id,
            password: dto.password,
            is_admin: dto.is_admin
        }))
    }

    /*public async fetchManyAndCount(): Promise<> {
        
    }*/
}
