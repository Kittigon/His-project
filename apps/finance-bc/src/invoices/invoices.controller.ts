import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

import { InvoicesService } from './invoices.service';

import { CreateInvoiceDto } from './dto/create-invoice.dto';

@Controller('invoices')
export class InvoicesController {
  constructor(
    private readonly invoicesService: InvoicesService,
  ) { }

  @Post()
  create(
    @Body()
    createInvoiceDto: CreateInvoiceDto,
  ) {
    return this.invoicesService.createInvoice(
      createInvoiceDto.visitId,
      createInvoiceDto.totalAmount,
    );
  }

  @Get()
  findAll() {
    return this.invoicesService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id')
    id: string,
  ) {
    return this.invoicesService.findOne(id);
  }

  // id = INVOICE_ID
  @Patch(':id/pay')
  payInvoice(
    @Param('id')
    id: string,
  ) {
    return this.invoicesService.payInvoice(id);
  }

  @Delete(':id')
  remove(
    @Param('id')
    id: string,
  ) {
    return this.invoicesService.remove(id);
  }
}