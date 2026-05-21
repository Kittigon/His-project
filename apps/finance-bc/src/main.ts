import { NestFactory } from '@nestjs/core';
import { FinanceBcModule } from './finance-bc.module';
import { ValidationPipe } from '@nestjs/common';
import { getRmqOptions } from '../../config/rmq.config';

async function bootstrap() {
  const app = await NestFactory.create(FinanceBcModule);

  app.connectMicroservice(getRmqOptions('finance_queue'));

  await app.startAllMicroservices();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(process.env.port ?? 3002);

  console.log('Finance Service running on 3002');
}
bootstrap();
