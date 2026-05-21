import { NestFactory } from '@nestjs/core';
import { OpdBcModule } from './opd-bc.module';
import { ValidationPipe } from '@nestjs/common';
import { getRmqOptions } from '../../config/rmq.config';

async function bootstrap() {
  const app = await NestFactory.create(OpdBcModule);

  app.connectMicroservice(getRmqOptions('opd_queue'));

  await app.startAllMicroservices();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(process.env.port ?? 3000);

  console.log('OPD Service running on 3000');
}
bootstrap();
