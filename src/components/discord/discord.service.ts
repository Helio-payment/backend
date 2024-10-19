import { HttpStatus, Injectable, Logger } from "@nestjs/common";
import {
    ActivitiesOptions,
    ActivityType,
    Client,
    GatewayIntentBits,
    Guild,
    GuildMember,
    Partials,
    PresenceStatusData,
    REST,
    Role,
    RoleCreateOptions,
    Routes,
    SharedSlashCommand,
} from 'discord.js';
import { DiscordRoleProductEntity } from "../product/discord/roles/entity/discord-roles-products.entity";
import { Err, Ok, Result } from "oxide.ts";
import { Exception } from "src/utils/exception";

@Injectable()
export class DiscordService {
    private readonly discordToken = process.env.DISCORD_TOKEN;
    private readonly discordClientId = process.env.DISCORD_CLIENT_ID;
    private readonly discordGuild = process.env.DISCORD_GUILD_ID;
    private readonly discordDevGuild = process.env.DISCORD_DEV_GUILD_ID;
    private logger = new Logger(DiscordService.name);

    private readonly client = new Client({
        intents: [
            GatewayIntentBits.Guilds,
            GatewayIntentBits.GuildMembers,
            GatewayIntentBits.GuildMessages,
            GatewayIntentBits.DirectMessages,
        ],
        partials: [Partials.Message, Partials.Channel],
        failIfNotExists: false,
    });

    public constructor() {
        this.client.login(this.discordToken)
            .then((token: string) => {
                this.logger.log('Discord bot logged in successfully');
            })
            .catch((error: Error) => {
                this.logger.error(`Failed to login: ${error.message}`);
            })
    }

    public async addRoleToUser(guildId: string, userId: string, roleId: string): Promise<Result<string, Exception>> {
        const guild: Guild = await this.client.guilds.fetch(guildId);

        this.logger.log("guild " + JSON.stringify(guild));

        const member: GuildMember = await guild.members.fetch(userId);

        this.logger.log("member " + JSON.stringify(member));

        const role: Role | null = await guild.roles.fetch(roleId);

        if (!role) {
            this.logger.error("null");
            return Err(new Exception(HttpStatus.NOT_FOUND, ["role not found"]));
        }
        await member.roles.add(role);
        return Ok("added");
    }

    public async createRole(option: RoleCreateOptions, guildId: string): Promise<Result<string, Exception>> {
        const guild: Guild = await this.client.guilds.fetch(guildId);
        const role: Role = await guild.roles.create(option)

        return Ok(role.id);
    }

    public async removeRole(user_id: string, server_id: string, role_id: string): Promise<Result<void, Exception>> {
        const guild: Guild = await this.client.guilds.fetch(server_id);
        const member: GuildMember = await guild.members.fetch(user_id);

        await member.roles.remove(role_id);
        return Ok(undefined);
    }
}
