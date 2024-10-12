import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { INestApplication, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PaypalService } from './components/payment-provider/paypal/paypal.service';
import * as fs from "fs";

async function bootstrap() {
    let app: INestApplication<any>;

    Logger.log(`Starting payment service on port ${process.env.PORT}`, 'Bootstrap');
    if (process.env.HTTPS === "true") {
        Logger.log("Starting in https");
        const httpsOptions = {
            key: fs.readFileSync(`${process.env.HTTPS_CERTIFICATES}/private-key.pem`),
            cert: fs.readFileSync(`${process.env.HTTPS_CERTIFICATES}/public-certificate.pem`),
            passphrase: process.env.HTTPS_PASSPHRASE
        };

        app = await NestFactory.create(AppModule, {
            httpsOptions
        });
    } else {
        app = await NestFactory.create(AppModule);
    }
    const configService = app.get(ConfigService);
    const paypalService = app.get<PaypalService>(PaypalService);

    Logger.log("setup res = " + JSON.stringify(await paypalService.setupWebhook()));
    app.enableCors({ origin: '*' });

    await app.listen(+configService.get("PORT"), "0.0.0.0");
}
bootstrap();
