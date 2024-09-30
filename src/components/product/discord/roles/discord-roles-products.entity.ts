import { AbstractDefaultEntity } from "../../../../abstract/entity/default.entity.abstract";
import { DiscordServerEntity } from "src/components/discord-server/discord-server.entity";
import { Column, Entity, ManyToOne } from "typeorm";

export interface DiscordRoleProductEntityInterface {
    guildId: string;
    userId: string;
    roleName: string;
    expiresAt: Date;
}

@Entity("discord_roles_products")
export class DiscordRoleProductEntity extends AbstractDefaultEntity {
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
    role_name: string;

    @Column({
        nullable: false,
        unique: false,
        type: "date"
    })
    expires_at: Date;

    @ManyToOne(() => DiscordServerEntity, server => server.discord_roles, { nullable: false, cascade: false })
    discord_server: DiscordServerEntity;
}
