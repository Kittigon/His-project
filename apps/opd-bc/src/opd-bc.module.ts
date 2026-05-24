import { Module } from '@nestjs/common';
import { OpdBcController } from './opd-bc.controller';
import { OpdBcService } from './opd-bc.service';
import { PatientModule } from './patients/patients.module';
import { VisitModule } from './visits/visits.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { postgresql, getRmqConfig } from '../../../lib/common/src';
import { ClientsModule } from '@nestjs/microservices';
import { EventsController } from './events/events.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: 'apps/opd-bc/.env.opd',
      isGlobal: true,
    }),
    ClientsModule.registerAsync([
      {
        name: 'RMQ_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) =>
          getRmqConfig(configService, 'RMQ_SERVICE', 'emr_queue'),
      },
    ]),
    TypeOrmModule.forRootAsync(postgresql),
    PatientModule, VisitModule],
  controllers: [OpdBcController , EventsController],
  providers: [OpdBcService],
})
export class OpdBcModule { }
