
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
    Logger.log(`Starting payment service on port ${process.env.PORT}`, 'Bootstrap');

    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);

    app.enableCors({ origin: '*' });

    await app.listen(+configService.get("PORT"));
}
bootstrap();
