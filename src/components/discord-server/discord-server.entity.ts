import { AbstractDefaultEntity } from "../../abstract/entity/default.entity.abstract";
import { Column, Entity, OneToMany } from "typeorm";
import { ProductEntity } from "../product/product.entity";
import { RoleEnum } from "../../enum/roles.enum";
import { DiscordRoleProductEntity } from "../product/discord/roles/discord-roles-products.entity";

export interface DiscordServerEntityInterface {
    discord_id: string;
    paypal_link?: string;
    products?: ProductEntity[];
    role?: RoleEnum
}

@Entity("discord_servers")
export class DiscordServerEntity extends AbstractDefaultEntity {
    public constructor(data: DiscordServerEntityInterface) {
        super();
        Object.assign(this, data);
    }

    @Column({
        type: "varchar",
        length: 20,
        nullable: false,
        unique: true
    })
    discord_id: string;

    @Column({
        unique: false,
        nullable: true,
        type: "varchar",
        length: 255
    })
    paypal_link?: string;

    @OneToMany(() => ProductEntity, product => product.server, { cascade: true })
    products: ProductEntity[];

    @Column({
        type: "enum",
        enum: RoleEnum,
        nullable: false,
        unique: false,
        default: RoleEnum.FREE
    })
    role: RoleEnum;

    @OneToMany(() => DiscordRoleProductEntity, server => server.discord_server, { nullable: false, cascade: true })
    discord_roles: DiscordRoleProductEntity;
}
