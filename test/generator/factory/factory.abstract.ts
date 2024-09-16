import { FindOptionsRelations, ObjectLiteral } from "typeorm";
import { Result } from "oxide.ts";
import { Exception } from "../../../src/utils/exception";
import { AbstractBuilder } from "../builder/builder.abstract";
import { TestService } from "../test.service.abstract";

export class AbstractFactory<
    Entity extends ObjectLiteral
> {
    protected primaryKey: string = "uuid";
    protected entities: Entity[] = [];
    protected relations: FindOptionsRelations<Entity> = {};

    public constructor(
        protected readonly service: TestService<Entity>,
        protected readonly builder: AbstractBuilder<Entity>
    ) { }

    public async emptyVerification(): Promise<void> {
        const res: Result<Entity[], Exception> = await this.service.findMany({});

        if (res.isErr())
            throw res.unwrapErr();
        if (res.unwrap().length > 0)
            throw new Error("Database is not empty on service " + this.service.constructor.name);
    }

    public async clean(): Promise<Result<Entity[], Exception>> {
        const foundEntitiesRes: Result<Entity[], Exception> = await this.service.findMany({
            where: this.entities.map(entity => ({ [this.primaryKey]: entity[this.primaryKey] })) as any,
            relations: this.relations
        })

        if (foundEntitiesRes.isErr())
            throw foundEntitiesRes.unwrapErr();

        const foundEntities: Entity[] = foundEntitiesRes.unwrap();
        const res: Result<Entity[], Exception> = await this.service.deleteMany(foundEntities, false);

        this.entities = [];
        return res;
    }

    public register(entities: Entity[]): void {
        this.entities.push(...entities);
    }

    public async create(): Promise<Entity>
    public async create(quantity: 1, builder?: AbstractBuilder<Entity> | AbstractBuilder<Entity>[]): Promise<Entity>
    public async create(quantity: number, builder?: AbstractBuilder<Entity> | AbstractBuilder<Entity>[]): Promise<Entity[]>
    public async create(
        quantity: number = 1,
        builder?: AbstractBuilder<Entity> | AbstractBuilder<Entity>[]
    ): Promise<Entity[] | Entity> {
        try {
            let res: Result<Entity[], Exception>;

            if (Array.isArray(builder)) {
                res = await this.service.saveMany(
                    Array.from({ length: quantity }, (_, i) => builder[i % builder.length]?.build() as Entity)
                );
            } else {
                res = await this.service.saveMany(
                    Array.from({ length: quantity }, () => builder ? builder.build() : this.builder.build())
                );
            }
            if (res.isErr()) {
                throw res.unwrapErr();
            }

            const entities: Entity[] = res.unwrap();

            this.entities.push(...entities);
            if (entities.length === 1)
                return entities[0] as Entity;
            return entities;
        } catch (err) {
            return this.create(quantity, builder);
        }
    }
}
