import { AbstractDefaultEntity } from "../../abstract/entity/default.entity.abstract";
import { Column, Entity, OneToMany } from "typeorm";
import { ProductEntity } from "../product/product.entity";
import { RoleEnum } from "../../enum/roles.enum";
import { DiscordRoleProductEntity } from "../product/discord/roles/entity/discord-roles-products.entity";

export interface DiscordServerEntityInterface {
    discord_id: string;
    paypal_link?: string;
    stripe_link?: string;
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

    @Column({
        unique: false,
        nullable: true,
        type: "varchar",
        length: 255
    })
    stripe_id?: string;

    @Column({
        type: "enum",
        enum: RoleEnum,
        nullable: false,
        unique: false,
        default: RoleEnum.FREE
    })
    role: RoleEnum;

    @OneToMany(() => ProductEntity, product => product.server, { cascade: true })
    products: ProductEntity[];

    @OneToMany(() => DiscordRoleProductEntity, role => role.server, { cascade: true })
    discord_roles: DiscordServerEntity;
}
