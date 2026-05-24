import { NestFactory } from '@nestjs/core';
import { OpdBcModule } from './opd-bc.module';
import { ValidationPipe } from '@nestjs/common';
import { getRmqOptions, setupSwagger } from '../../../lib/common/src';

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

  setupSwagger(app);

  await app.listen(process.env.port ?? 3000);

  console.log('OPD Service running on 3000');
  console.log('Swagger docs available at http://localhost:3000/api/docs');
}
bootstrap();
