import { ObjectLiteral } from "typeorm";

export abstract class AbstractBuilder<
    Entity extends ObjectLiteral
> {
    protected entity: Entity = {} as Entity;

    public abstract build(): Entity;
}
