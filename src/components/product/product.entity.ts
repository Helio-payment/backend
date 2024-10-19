import { AbstractDefaultEntity } from "../../abstract/entity/default.entity.abstract";
import { Column, Entity, ManyToOne, OneToMany } from "typeorm";
import { ProductEnum } from "../../enum/product.enum";
import { DiscordRoleProductEntity } from "./discord/roles/entity/discord-roles-products.entity";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";

export interface ProductEntityInterface {
    type: ProductEnum;
    server?: DiscordServerEntity;
}

@Entity("products")
export class ProductEntity extends AbstractDefaultEntity {
    public constructor(data: ProductEntityInterface) {
        super();
        Object.assign(this, data);
    }

    @Column({
        unique: false,
        nullable: false,
        type: "enum",
        enum: ProductEnum
    })
    type: ProductEnum;

    @OneToMany(() => DiscordRoleProductEntity, role => role.product, { nullable: true, cascade: true })
    discord_roles: DiscordRoleProductEntity[];

    @ManyToOne(() => DiscordServerEntity, server => server.products)
    server: DiscordServerEntity;
}
