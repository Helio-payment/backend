import { AbstractDefaultEntity } from "src/abstract/entity/default.entity.abstract";
import { Column, Entity } from "typeorm";

export interface DiscordRoleProductInstanceEntityInterface {
    user_id: string;
    server_id: string;
    role_id: string;
    expires_at: Date;
    user_from_id: string;
}

@Entity("discord_roles_products_instance")
export class DiscordRoleProductInstanceEntity extends AbstractDefaultEntity {
    public constructor(data: DiscordRoleProductInstanceEntityInterface) {
        super();
        Object.assign(this, data);
    }

    @Column({
        nullable: false,
        unique: false,
        type: "varchar",
        length: 255
    })
    user_id: string;

    @Column({
        nullable: false,
        unique: false,
        type: "varchar",
        length: 255
    })
    user_from_id: string;

    @Column({
        nullable: false,
        unique: false,
        type: "varchar",
        length: 255
    })
    server_id: string;

    @Column({
        nullable: false,
        unique: false,
        type: "varchar",
        length: 255
    })
    role_id: string;

    @Column({
        nullable: false,
        unique: false,
        type: "timestamp"
    })
    expires_at: Date;
}
