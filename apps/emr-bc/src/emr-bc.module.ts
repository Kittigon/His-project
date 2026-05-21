import { Module } from '@nestjs/common';
import { EmrBcController } from './emr-bc.controller';
import { EmrBcService } from './emr-bc.service';
import { MedicalRecordsModule } from './medical-records/medical-records.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { postgresql } from 'apps/config/postgresql.config';
import { EventsController } from './events/events.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: 'apps/emr-bc/.env.emr-bc',
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync(postgresql),
    MedicalRecordsModule],
  controllers: [EmrBcController , EventsController],
  providers: [EmrBcService],
})
export class EmrBcModule { }
