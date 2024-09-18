import { HttpStatus, Logger } from '@nestjs/common';

import { Err, None, Ok, Option, Result, Some } from 'oxide.ts';
import { Exception } from '../../utils/exception';
import { FindManyOptions, ObjectLiteral, Repository, SaveOptions, SelectQueryBuilder } from 'typeorm';
import { AbstractFilterRequestDto } from '../dto-request/filter-request.dto.abstract';

export abstract class DefaultService<T extends ObjectLiteral> {
    protected readonly logger: Logger;

    constructor(
        protected readonly name: string,
        private readonly repository: Repository<T>,
    ) {
        this.logger = new Logger(this.name);
    }

    /**
     * @brief         Find many entities in the database
     * @param options The options to find the entities
     * @returns       The found entities
     */
    protected async findMany(options: FindManyOptions<T>): Promise<Result<T[], Exception>> {
        try {
            this.logger.debug(`Finding many ${this.name} with options: ${JSON.stringify(options.where)}`);

            const result: T[] = await this.repository.find(options);

            this.logger.debug(`Found ${result.length} ${this.name}: ${JSON.stringify(result)}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to find many ${this.name}: ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief           Find many entities in the database and count them
     * @param options   The options to find the entities
     * @returns         The found entities and the count
     */
    protected async findManyAndCount(options: FindManyOptions<T>): Promise<Result<[T[], number], Exception>> {
        try {
            this.logger.debug(`Finding and couting many ${this.name} with options: ${JSON.stringify(options.where)}`);

            const result: [T[], number] = await this.repository.findAndCount(options);

            this.logger.debug(`Found and counted ${result[0].length} ${this.name}: ${JSON.stringify(result[0])}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to find and count many ${this.name}: ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief           Find one entity in the database
     * @param options   The options to find the entity
     * @returns         The found entity
     */
    protected async findOne(options: FindManyOptions<T>): Promise<Result<Option<T>, Exception>> {
        try {
            this.logger.debug(`Finding one ${this.name} with options: ${JSON.stringify(options.where)}`);

            const result: T | null = await this.repository.findOne(options);

            this.logger.debug(`Found one ${this.name}: ${JSON.stringify(result)}`);

            return Ok(result ? Some(result) : None);
        } catch (err: unknown) {
            this.logger.error(`Failed to find one ${this.name}: ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief           Count entities in the database
     * @param options   The options to count the entities
     * @returns         The count
     */
    protected async count(options: FindManyOptions<T>): Promise<Result<number, Exception>> {
        try {
            this.logger.debug(`Counting ${this.name} with options: ${JSON.stringify(options.where)}`);

            const result: number = await this.repository.count(options);

            this.logger.debug(`Counted ${result} ${this.name}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to count ${this.name}: ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief           Save many entities in the database
     * @param entities  The entities to save
     * @returns         The saved entities
     */
    protected async saveMany(entities: T[], options?: SaveOptions): Promise<Result<T[], Exception>> {
        try {
            this.logger.debug(`Saving many ${this.name}: (options: ${JSON.stringify(options)}) ${JSON.stringify(entities)}`);

            const result: T[] = await this.repository.save(entities, options);

            this.logger.debug(`Saved many ${this.name}: (options: ${JSON.stringify(options)}) ${JSON.stringify(result)}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to save many ${this.name}: ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief        Save one entity in the database
     * @param entity The entity to save
     * @returns      The saved entity
     */
    protected async saveOne(entity: T, options?: SaveOptions): Promise<Result<T, Exception>> {
        try {
            this.logger.debug(`Saving one ${this.name}: (options: ${JSON.stringify(options)}) ${JSON.stringify(entity)}`);

            const result: T = await this.repository.save(entity, options);

            this.logger.debug(`Saved one ${this.name}: (options: ${JSON.stringify(options)}) ${JSON.stringify(result)}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to save one ${this.name}: ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief           Delete many entities in the database
     * @param entities  The entities to delete
     * @param force     Whether to force delete the entities
     *                  /!\ This parameter must be used only for testing purposes
     * @returns         The deleted entities
     */
    protected async deleteMany(entities: T[], force: boolean = false): Promise<Result<T[], Exception>> {
        try {
            this.logger.debug(`Deleting many ${this.name}: ${JSON.stringify(entities)}`);

            let result: T[];

            if (force) {
                result = await this.repository.remove(entities);
            } else {
                result = await this.repository.softRemove(entities);
            }

            this.logger.debug(`Deleted many ${this.name}: ${JSON.stringify(entities)}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to delete many ${this.name}: ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief        Delete one entity in the database
     * @param entity The entity to delete
     * @returns      The deleted entity
     */
    protected async deleteOne(entity: T, options?: SaveOptions): Promise<Result<T, Exception>> {
        try {
            this.logger.debug(`Deleting one ${this.name}: ${JSON.stringify(entity)}`);

            const result: T = await this.repository.softRemove(entity, options);

            this.logger.debug(`Deleted one ${this.name}: ${JSON.stringify(entity)}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to delete one ${this.name}: ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    protected formatFilterRequest(dto?: AbstractFilterRequestDto) {
        const options: FindManyOptions<T> = {};

        if (!dto) return options;

        if (dto.order_column) {
            options.order = { [dto.order_column]: dto.order } as any;
        }

        if (dto.size && (dto.page || dto.page === 0)) {
            options.skip = dto.size * dto.page;
            options.take = dto.size;
        }

        return options;
    }

    /**
     * @brief             Create a query builder for the entity
     * @param alias       The alias of the entity
     * @returns           The query builder
     */
    protected createQueryBuilder(alias: string): SelectQueryBuilder<T> {
        this.logger.debug(`Creating query builder for ${this.name} with alias: "${alias}"`);
        return this.repository.createQueryBuilder(alias);
    }

    /**
     * @brief               Format filter request for the query builder
     * @param query_builder The query builder
     * @param dto           The filter request DTO
     * @returns             The formatted query builder
     */
    protected formatFilterRequestQueryBuilder(
        query_builder: SelectQueryBuilder<T>,
        dto?: AbstractFilterRequestDto,
    ): SelectQueryBuilder<T> {
        if (!dto) return query_builder;

        if (dto.order_column) {
            const formatted_column = query_builder.alias + '.' + dto.order_column; // Ex: user.created_at

            query_builder.orderBy(formatted_column, dto.order);
        }

        if (dto.size && (dto.page || dto.page === 0)) {
            query_builder.skip(dto.size * dto.page);
            query_builder.take(dto.size);
        }

        return query_builder;
    }

    /**
     * @brief               Execute a query builder for many entities
     * @param query_builder The query builder
     * @returns             The result of the query builder
     */
    protected async queryBuilderExecuteMany(query_builder: SelectQueryBuilder<T>): Promise<Result<T[], Exception>> {
        try {
            this.logger.debug(`Executing query builder for ${this.name} (many): ${query_builder.getQuery()}`);

            const result: T[] = await query_builder.getMany();

            this.logger.debug(`Executed query builder for ${this.name} (many): ${JSON.stringify(result)}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to execute query builder for ${this.name} (many): ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief               Execute a query builder for many entities and count them
     * @param query_builder The query builder
     * @returns             The result of the query builder
     */
    protected async queryBuilderExecuteManyAndCount(
        query_builder: SelectQueryBuilder<T>,
    ): Promise<Result<[T[], number], Exception>> {
        try {
            this.logger.debug(`Executing query builder for ${this.name} (many and count): ${query_builder.getQuery()}`);

            const result: [T[], number] = await query_builder.getManyAndCount();

            this.logger.debug(`Executed query builder for ${this.name} (many and count): ${JSON.stringify(result)}`);

            return Ok(result);
        } catch (err: unknown) {
            this.logger.error(`Failed to execute query builder for ${this.name} (many and count): ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }

    /**
     * @brief               Execute a query builder for one entity
     * @param query_builder The query builder
     * @returns             The result of the query builder
     */
    protected async queryBuilderExecuteOne(query_builder: SelectQueryBuilder<T>): Promise<Result<Option<T>, Exception>> {
        try {
            this.logger.debug(`Executing query builder for ${this.name} (one): ${query_builder.getQuery()}`);

            const result: T | null = await query_builder.getOne();

            this.logger.debug(`Executed query builder for ${this.name} (one): ${JSON.stringify(result)}`);

            return Ok(result ? Some(result) : None);
        } catch (err: unknown) {
            this.logger.error(`Failed to execute query builder for ${this.name} (one): ${err as string}`);
            return Err(new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string]));
        }
    }
}
