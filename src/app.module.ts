import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiscordServerModule } from './components/discord-server/discord-server.module';
import { UserModule } from './components/user/user.module';
import { AuthModule } from './components/auth/auth.module';
import { join } from 'path';
import { ProductModule } from './components/product/product.module';
import { DonateModule } from './components/donate/donate.module';
import { DiscordRolesProductsModule } from './components/product/discord/roles/discord-roles-products.module';
import { BuyModule } from './components/buy/buy.module';
import { DiscordModule } from './components/discord/discord.module';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.get('PSQL_HOST'),
                port: +configService.get('PSQL_PORT'),
                username: configService.get('PSQL_USERNAME'),
                password: configService.get('PSQL_PASSWORD'),
                database: configService.get('PSQL_DATABASE'),
                entities: [join(__dirname, '**/*.entity{.ts,.js}')],
                synchronize: configService.get('PSQL_SYNC') === 'true',
            }),
            inject: [ConfigService],
        }),
        DiscordServerModule,
        DiscordRolesProductsModule,
        UserModule,
        AuthModule,
        ProductModule,
        DonateModule,
        BuyModule,
        DiscordModule,
        ScheduleModule.forRoot()
    ],
})
export class AppModule {}
