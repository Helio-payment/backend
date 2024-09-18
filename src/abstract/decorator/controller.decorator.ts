import { HttpStatus, Logger } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { plainToInstance } from "class-transformer";
import { Option, Result } from "oxide.ts";
import { AuthPayload } from "../../components/auth/auth.service";
import { FetchUserRequestType } from "../../components/user/dto-request/fetch-user-request.dto";
import { UserEntity } from "../../components/user/user.entity";
import { RouteConfig } from "../../utils/communication.types";
import { Exception } from "../../utils/exception";

export function HandleMany(config: RouteConfig<any, any>): MethodDecorator {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        const method = async function (...args: any[]) {
            this.logger.debug(`Received execute ${config.name} (${config.method})`);

            try {
                const [headers, body] = args;
                let user: UserEntity | undefined = undefined;
                let payload: AuthPayload;

                if (!headers || !body)
                    throw new Exception(HttpStatus.INTERNAL_SERVER_ERROR, ["Require both headers and body"]);
                if (config.sign) {
                    const token: string | undefined = headers["authorization"];

                    if (!token)
                        throw new Exception(HttpStatus.UNAUTHORIZED, ["Missing token"]);
                    try {
                        const auth: string | undefined = token.split(" ")[1];

                        if (!auth)
                            throw new Exception(HttpStatus.BAD_REQUEST, ["Missing token"]);
                        payload = await this.authService.logIn(auth);
                    } catch (err: any) {
                        this.logger.error(err as string);
                        throw new Exception(HttpStatus.UNAUTHORIZED, [err as string]);
                    }

                    const userRes: Result<Option<UserEntity>, Exception> = await this.userService.fetchOne({
                        type: FetchUserRequestType.UUID,
                        value: payload.uuid
                    });

                    if (userRes.isErr())
                        throw userRes.unwrapErr();
                    if (userRes.unwrap().isNone())
                        throw new Exception(HttpStatus.NOT_FOUND, ["User not found"]);
                    user = userRes.unwrap().unwrap();
                }
                let result: Result<[any[], number], Exception>;

                if (user) {
                    result = await originalMethod.apply(this, [user, body]);
                } else {
                    result = await originalMethod.apply(this, [body]);
                }
                if (result.isErr())
                    throw result.unwrapErr();

                const [data, count] = result.unwrap();

                return plainToInstance(config.res_type, { data, count });
            } catch (err: unknown) {
                if (err instanceof Exception) {
                    this.logger.error("Handled error " + err.message)
                    throw err.toHttpException()
                };

                this.logger.fatal(`Failed to execute ${config.name} (${config.method}): ${err as string}`);

                throw (new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string])).toHttpException();
            }
        };
        descriptor.value = method;
        return descriptor;
    };
}

export function Handle(config: RouteConfig<any, any>): MethodDecorator {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        const method = async function (...args: any[]) {
            this.logger.debug(`Received execute ${config.name} (${config.method})`);
            this.logger.debug("args " + JSON.stringify(args));

            try {
                const [headers, {"body": body}] = args;
                let user: UserEntity | undefined = undefined;
                let payload: AuthPayload;

                if (!headers || !body)
                    throw new Exception(HttpStatus.INTERNAL_SERVER_ERROR, ["Require both headers and body"]);
                if (config.sign) {
                    const token: string | undefined = headers["authorization"];

                    if (!token) {
                        this.logger.warn("Missing token")
                        throw new Exception(HttpStatus.UNAUTHORIZED, ["Missing token"]);
                    }

                    const auth: string | undefined = token.split(" ")[1];

                    if (!auth) {
                        this.logger.warn("Missing token")
                        throw new Exception(HttpStatus.BAD_REQUEST, ["Missing token"]);
                    }
                    try {
                        payload = await this.authService.logIn(auth);
                    } catch (err: any) {
                        this.logger.error(err as string);
                        throw new Exception(HttpStatus.UNAUTHORIZED, ["Wrong token"]);
                    }

                    const userRes: Result<Option<UserEntity>, Exception> = await this.userService.fetchOne({
                        type: FetchUserRequestType.UUID,
                        value: payload.uuid
                    });

                    if (userRes.isErr())
                        throw userRes.unwrapErr();
                    if (userRes.unwrap().isNone())
                        throw new Exception(HttpStatus.NOT_FOUND, ["User not found"]);
                    user = userRes.unwrap().unwrap();
                }
                let result: Result<any, Exception>;

                if (user) {
                    result = await originalMethod.apply(this, [headers, body, user]);
                } else {
                    result = await originalMethod.apply(this, [headers, body]);
                }
                if (result.isErr())
                    throw result.unwrapErr();
                return plainToInstance(config.res_type, result.unwrap());
            } catch (err: unknown) {
                if (err instanceof Exception) {
                    this.logger.error(JSON.stringify(err.message));
                    throw err.toHttpException();
                }

                this.logger.error(`Failed to execute ${config.name} (${config.method}): ${err as string}`);

                throw (new Exception(HttpStatus.INTERNAL_SERVER_ERROR, [err as string])).toHttpException();
            }
        };
        descriptor.value = method;
        return descriptor;
    };
}