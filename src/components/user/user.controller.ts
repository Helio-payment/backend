import { Body, Controller, Get, Headers, Post } from "@nestjs/common";
import { DefaultController } from "src/abstract/controller/default.controller.abstract";
import { CreateUserRequestDto } from "./dto-request/create-user-request.dto";
import { Ok, Result } from "oxide.ts";
import { Exception } from "src/utils/exception";
import { UserEntity } from "./user.entity";
import { UserService } from "./user.service";
import { AuthService } from "../auth/auth.service";
import { Handle } from "src/abstract/decorator/controller.decorator";
import { USER_ROUTES } from "./user.types";
import { UserResponseDto } from "./dto-response/user-response.dto";

@Controller("user")
export class UserController extends DefaultController {
    public constructor(
        userService: UserService,
        authService: AuthService
    ) {
        super(UserController.name, userService, authService);
    }

    @Post("")
    @Handle(USER_ROUTES.CREATE)
    public async create(
        @Headers() headers: any,
        @Body() dto: CreateUserRequestDto
    ): Promise<Result<UserEntity, Exception>> {
        this.logger.log(JSON.stringify(dto));
        return this.userService.create(dto);
    }

    @Get("")
    public async get(
        @Body() dto: CreateUserRequestDto
    ): Promise<Result<[UserResponseDto[], number], Exception>> {
        //return this.userService.fetchManyAndCount(dto)
        return Ok([[], 0])
    }
}
