import { AbstractDefaultEntity } from "../../../../../abstract/entity/default.entity.abstract";
import { Column, Entity, ManyToOne, OneToOne } from "typeorm";
import { ProductEntity } from "../../../product.entity";
import { DiscordServerEntity } from "../../../../discord-server/discord-server.entity";

export interface DiscordRoleProductEntityInterface {
    role_name: string;
    price: number;
    duration: number;
    product: ProductEntity;
    discord_id: string;
    server: DiscordServerEntity;
}

@Entity("discord_roles_products")
export class DiscordRoleProductEntity extends AbstractDefaultEntity {
    public constructor(data: DiscordRoleProductEntityInterface) {
        super();
        Object.assign(this, data);
    }

    @Column({
        nullable: false,
        unique: false,
        type: "varchar",
        length: 255
    })
    role_name: string;

    @Column({
        nullable: false,
        unique: true,
        type: "varchar",
        length: 255
    })
    discord_id: string;

    @Column({
        nullable: false,
        unique: false,
        type: "float"
    })
    price: number;

    @Column({
        nullable: false,
        unique: false,
        type: "float"
    })
    duration: number; // minutes

    @ManyToOne(() => ProductEntity, product => product.discord_roles, { nullable: false })
    product: ProductEntity;

    @ManyToOne(() => DiscordServerEntity, server => server.discord_roles, { nullable: false })
    server: DiscordServerEntity;
}
