import { HttpStatus, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { Err, Ok, Option, Result } from 'oxide.ts';
import { UserEntity } from '../user/user.entity';
import { Exception } from '../../utils/exception';
import { AuthToken } from './auth.types';
import { FetchUserRequestType } from '../user/dto-request/fetch-user-request.dto';

export type AuthPayload = {
    uuid: string;
};

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService
    ) {}

    public async signIn(
        discord_id: string,
        pass: string,
    ): Promise<Result<AuthToken, Exception>> {
        const userRes: Result<Option<UserEntity>, Exception> = await this.userService.fetchOne({
            type: FetchUserRequestType.DISCORD_ID,
            value: discord_id
        });

        if (userRes.isErr())
            return userRes;
        if (userRes.unwrap().isNone())
            return Err(new Exception(HttpStatus.NOT_FOUND, ["User not found"]));

        const user: UserEntity = userRes.unwrap().unwrap();

        if (user.password !== pass)
            return Err(new Exception(HttpStatus.UNAUTHORIZED, ["Wrong password"]));

        const payload: AuthPayload = { uuid: user.uuid };

        return Ok({
            access_token: await this.jwtService.signAsync(payload),
        });
    }

    public logIn(token: string): Promise<AuthToken> {
        return this.jwtService.verifyAsync(token, { secret: process.env.JWT_SECRET });
    }
}
