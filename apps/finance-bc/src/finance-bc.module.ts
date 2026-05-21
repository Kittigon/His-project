import { Module } from '@nestjs/common';
import { FinanceBcController } from './finance-bc.controller';
import { FinanceBcService } from './finance-bc.service';
import { InvoicesModule } from './invoices/invoices.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { postgresql } from 'apps/config/postgresql.config';
import { EventsController } from './events/events.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: 'apps/finance-bc/.env.finance-bc',
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync(postgresql),
    InvoicesModule],
  controllers: [FinanceBcController , EventsController],
  providers: [FinanceBcService],
})
export class FinanceBcModule {}
