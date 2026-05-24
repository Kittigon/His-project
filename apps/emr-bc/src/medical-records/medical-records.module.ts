import { Module } from '@nestjs/common';
import { MedicalRecordsService } from './medical-records.service';
import { MedicalRecordsController } from './medical-records.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicalRecordEntity } from './entities/medical-record.entity';
import { ClientsModule } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getRmqConfig } from '../../../../lib/common/src';

@Module({
  imports: [TypeOrmModule.forFeature([MedicalRecordEntity]),
  ClientsModule.registerAsync([
    {
      name: 'FINANCE_SERVICE',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        getRmqConfig(configService, 'FINANCE_SERVICE', 'finance_queue'),
    },
  ]),
  ],
  controllers: [MedicalRecordsController],
  providers: [MedicalRecordsService],
})
export class MedicalRecordModule { }
