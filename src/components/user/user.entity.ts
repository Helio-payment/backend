import { AbstractDefaultEntity } from "../../abstract/entity/default.entity.abstract";
import { Column, Entity, OneToMany } from "typeorm";
import { ProductEntity } from "../product/product.entity";

export interface UserEntityInterface {
    is_admin?: boolean;
    password: string;
    discord_id: string;
}

@Entity("users")
export class UserEntity extends AbstractDefaultEntity {
    public constructor(data: UserEntityInterface) {
        super();
        Object.assign(this, data);
    }

    @Column({
        type: "varchar",
        length: 20,
        nullable: false,
        unique: true,
    })
    discord_id: string;

    @Column({
        type: "bool",
        nullable: false,
        unique: false,
        default: false
    })
    is_admin: boolean;

    @Column({
        type: "varchar",
        length: 20,
        nullable: false,
        unique: false,
    })
    password: string;

    @OneToMany(() => ProductEntity, product => product.created_by, { nullable: false, cascade: false })
    products_created: ProductEntity[];
}
