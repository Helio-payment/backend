import { DefaultService } from "../../abstract/service/default.service";
import { ProductEntity } from "./product.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateProductDto } from "./dto-request/create-product-request.dto";
import { UserEntity } from "../user/user.entity";
import { Result } from "oxide.ts";
import { Exception } from "../../utils/exception";

export class ProductService extends DefaultService<ProductEntity> {
    public constructor(
        @InjectRepository(ProductEntity) productRepository: Repository<ProductEntity>
    ) {
        super(ProductService.name, productRepository);
    }

    public async create(
        user: UserEntity,
        dto: CreateProductDto
    ): Promise<Result<ProductEntity, Exception>> {
        return this.saveOne(new ProductEntity({
            name: dto.name,
            price: dto.price,
            created_by: user
        }));
    }
}
