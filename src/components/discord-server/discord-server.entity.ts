import { AbstractDefaultEntity } from "../../abstract/entity/default.entity.abstract";
import { Column, Entity, OneToMany } from "typeorm";
import { ProductEntity } from "../product/product.entity";

export interface DiscordServerEntityInterface {
    discord_id: string;
    paypal_link?: string;
    products?: ProductEntity[];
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
}
