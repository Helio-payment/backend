import { AbstractDefaultEntity } from "../../../abstract/entity/default.entity.abstract";
import { Column, Entity, OneToMany } from "typeorm";
import { DiscordServerEntity } from "../discord-server.entity";

export interface DiscordServerRankEntityInterface {
    name: string;
    number_of_discord_roles: number;
    price: number;
    monthly: boolean;
}

@Entity("discord_server_rank")
export class DiscordServerRankEntity extends AbstractDefaultEntity {
    public constructor(data: DiscordServerRankEntityInterface) {
        super();
        Object.assign(this, data);
    }

    @Column({
        type: "varchar",
        length: 255,
        unique: true,
        nullable: false
    })
    name: string;

    @Column({
        type: "int",
        unique: false,
        nullable: false
    })
    number_of_discord_roles: number;

    @Column({
        type: "int",
        unique: false,
        nullable: false
    })
    price: number;

    @Column({
        type: "bool",
        unique: false,
        nullable: false
    })
    monthly: boolean;

    @OneToMany(() => DiscordServerEntity, server => server.rank, { cascade: false })
    servers: DiscordServerEntity[];
}
