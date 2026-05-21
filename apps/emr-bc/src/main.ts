import { NestFactory } from '@nestjs/core';
import { EmrBcModule } from './emr-bc.module';
import { ValidationPipe } from '@nestjs/common';
import { getRmqOptions } from '../../config/rmq.config';

async function bootstrap() {
  const app = await NestFactory.create(EmrBcModule);

  app.connectMicroservice(getRmqOptions('emr_queue'));

  await app.startAllMicroservices();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  await app.listen(process.env.port ?? 3001);

  console.log('EMR Service running on 3001');
}
bootstrap();
