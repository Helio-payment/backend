import { DefaultService } from "../../abstract/service/default.service";
import { ProductEntity } from "./product.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateProductDto } from "./dto-request/create-product-request.dto";
import { UserEntity } from "../user/user.entity";
import { Err, Option, Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { DiscordServerService } from "../discord-server/discord-server.service";
import { DiscordServerEntity } from "../discord-server/discord-server.entity";
import { HttpStatus } from "@nestjs/common";

export class ProductService extends DefaultService<ProductEntity> {
    public constructor(
        @InjectRepository(ProductEntity) productRepository: Repository<ProductEntity>,
        private readonly discordServerService: DiscordServerService
    ) {
        super(ProductService.name, productRepository);
    }

    public async create(
        user: UserEntity,
        dto: CreateProductDto
    ): Promise<Result<ProductEntity, Exception>> {
        const res: Result<Option<DiscordServerEntity>, Exception> = await this.discordServerService.fetch(dto.server);

        if (res.isErr())
            return res;
        if (res.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["discord server not found"]));
        return this.saveOne(new ProductEntity({
            name: dto.name,
            price: dto.price,
            created_by: user,
            server: res.unwrap().unwrap()
        }));
    }
}
