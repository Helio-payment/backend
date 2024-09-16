import { AbstractDefaultEntity } from "src/abstract/entity/default.entity.abstract";
import { Column, Entity } from "typeorm";

export interface DiscordServerEntityInterface {
    server_id: string;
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
    server_id: string;
}
