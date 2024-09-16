import { Option, Result } from "oxide.ts";
import { Exception } from "../../src/utils/exception";
import { FindManyOptions, ObjectLiteral, SaveOptions } from "typeorm";
import { DefaultService } from "src/abstract/service/default.service";

export abstract class TestService<
    Entity extends ObjectLiteral,
> extends DefaultService<Entity> {
    public abstract saveOne(entity: Entity, options?: SaveOptions | undefined): Promise<Result<Entity, Exception>>;

    public abstract saveMany(entities: Entity[], options?: SaveOptions | undefined): Promise<Result<Entity[], Exception>>;

    public abstract findOne(options: FindManyOptions<Entity>): Promise<Result<Option<Entity>, Exception>>;

    public abstract findMany(options: FindManyOptions<Entity>): Promise<Result<Entity[], Exception>>;

    public abstract deleteMany(entities: Entity[], force: boolean): Promise<Result<Entity[], Exception>>
}
