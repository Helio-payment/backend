import { Body, Controller, Logger, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { SignRequestDto } from "./dto-request/sign-request.dto";
import { Result } from "oxide.ts";
import { Exception } from "../../utils/exception";
import { AuthToken } from "./auth.types";

@Controller("auth")
export class AuthController {
    private logger: Logger = new Logger("auth");

    public constructor(
        private readonly authService: AuthService 
    ) { }

    @Post("sign")
    public async sign(@Body() body: SignRequestDto) {
        const res: Result<AuthToken, Exception> = await this.authService.signIn(body.discord_id, body.password)

        if (res.isErr())
            throw res.unwrapErr();
        return res.unwrap();
    }
}