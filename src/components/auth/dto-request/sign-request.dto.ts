import { IsDefined } from "class-validator";

export class SignRequestDto {
    @IsDefined()
    password: string;

    @IsDefined()
    discord_id: string;
}
