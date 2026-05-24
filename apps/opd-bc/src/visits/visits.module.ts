import { Module } from '@nestjs/common';
import { VisitsService } from './visits.service';
import { VisitsController } from './visits.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VisitEntity } from './entities/visit.entity';
import { ClientsModule } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getRmqConfig } from '../../../../lib/common/src';

@Module({
  imports: [
    TypeOrmModule.forFeature([VisitEntity]),
    ClientsModule.registerAsync([
      {
        name: 'HIS_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) =>
          getRmqConfig(configService, 'HIS_SERVICE', 'emr_queue'),
      },
    ]),
  ],
  controllers: [VisitsController],
  providers: [VisitsService],
  exports: [VisitsService],
})
export class VisitModule {}
