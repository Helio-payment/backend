import { Body, Controller, Get, Headers, Post } from "@nestjs/common";
import { DefaultController } from "../../abstract/controller/default.controller.abstract";
import { CreateUserRequestDto } from "./dto-request/create-user-request.dto";
import { Ok, Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { UserEntity } from "./user.entity";
import { UserService } from "./user.service";
import { AuthService } from "../auth/auth.service";
import { UserResponseDto } from "./dto-response/user-response.dto";
import { plainToInstance } from "class-transformer";

@Controller("user")
export class UserController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService
    ) {
        super(UserController.name, userService, authService);
    }

    @Post("")
    public async create(
        @Body() dto: CreateUserRequestDto
    ): Promise<UserResponseDto> {
        const res: Result<UserEntity, Exception> = await this.userService.create(dto);

        if (res.isErr())
            throw res.unwrapErr().toHttpException()
        return plainToInstance(UserResponseDto, res.unwrap());
    }

    @Get("")
    public async get(
        @Body() dto: CreateUserRequestDto
    ): Promise<Result<[UserResponseDto[], number], Exception>> {
        //return this.userService.fetchManyAndCount(dto)
        return Ok([[], 0])
    }
}
