import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PaypalService } from './components/payment-provider/paypal/paypal.service';

async function bootstrap() {
    Logger.log(`Starting payment service on port ${process.env.PORT}`, 'Bootstrap');

    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);
    const paypalService = app.get<PaypalService>(PaypalService);

    Logger.log("setup res = " + JSON.stringify(await paypalService.setupWebhook()));
    app.enableCors({ origin: '*' });

    await app.listen(+configService.get("PORT"), "0.0.0.0");
}
bootstrap();
