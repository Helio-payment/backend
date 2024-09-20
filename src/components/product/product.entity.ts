import { AbstractDefaultEntity } from "../../abstract/entity/default.entity.abstract";
import { Column, Entity, ManyToOne } from "typeorm";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";
import { UserEntity } from "../user/user.entity";

export interface ProductEntityInterface {
    price: number;
    name: string;
    created_by: UserEntity;
    server: DiscordServerEntity;
}

@Entity("products")
export class ProductEntity extends AbstractDefaultEntity {
    public constructor(data: ProductEntityInterface) {
        super();
        Object.assign(this, data);
    }

    @Column({
        nullable: false,
        unique: false,
        type: "float"
    })
    price: number;

    @Column({
        type: "varchar",
        nullable: false,
        unique: false
    })
    name: string;

    @ManyToOne(() => DiscordServerEntity, server => server.products, { nullable: false, cascade: false })
    server: DiscordServerEntity;

    @ManyToOne(() => UserEntity, user => user.products_created, { cascade: false, nullable: false })
    created_by: UserEntity;
}
