import { Logger } from "@nestjs/common";
import { AuthService } from "../../components/auth/auth.service";
import { UserService } from "../../components/user/user.service";

export abstract class DefaultController {
    protected logger: Logger;

    public constructor(
        protected readonly controllerName: string,
        protected readonly userService: UserService,
        protected readonly authService: AuthService,
    ) {
        this.logger = new Logger(controllerName);
    }
}
