import { Module } from '@nestjs/common';
import { InvoicesService } from './invoices.service';
import { InvoicesController } from './invoices.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvoiceEntity } from './entities/invoice.entity';
import { ClientsModule } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getRmqConfig } from '../../../../lib/common/src';

@Module({
  imports: [TypeOrmModule.forFeature([InvoiceEntity]),
  ClientsModule.registerAsync([
    {
      name: 'OPD_SERVICE',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        getRmqConfig(configService, 'OPD_SERVICE', 'opd_queue'),
    },
  ]),
  ],
  controllers: [InvoicesController],
  providers: [InvoicesService],
  exports: [InvoicesService],
})
export class InvoiceModule { }
