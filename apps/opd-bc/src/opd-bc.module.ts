import { Module } from '@nestjs/common';
import { OpdBcController } from './opd-bc.controller';
import { OpdBcService } from './opd-bc.service';
import { PatientsModule } from './patients/patients.module';
import { VisitsModule } from './visits/visits.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { postgresql } from 'apps/config/postgresql.config'
import { ClientsModule } from '@nestjs/microservices';
import { getRmqConfig } from 'apps/config/rmq.config';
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
    PatientsModule, VisitsModule],
  controllers: [OpdBcController , EventsController],
  providers: [OpdBcService],
})
export class OpdBcModule { }
