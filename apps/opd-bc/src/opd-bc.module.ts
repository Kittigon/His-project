import { Module } from '@nestjs/common';
import { OpdBcController } from './opd-bc.controller';
import { OpdBcService } from './opd-bc.service';
import { PatientsModule } from './patients/patients.module';
import { VisitsModule } from './visits/visits.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { postgresql } from 'apps/config/postgresql.config'

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: 'apps/opd-bc/.env.opd',
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync(postgresql),
    PatientsModule, VisitsModule],
  controllers: [OpdBcController],
  providers: [OpdBcService],
})
export class OpdBcModule { }
