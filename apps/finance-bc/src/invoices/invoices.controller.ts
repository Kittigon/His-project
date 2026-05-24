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

import { CreateInvoiceDTO } from './dto/create-invoice.dto';

@Controller('invoices')
export class InvoicesController {
  constructor(
    private readonly invoicesService: InvoicesService,
  ) { }

  @Post()
  create(
    @Body()
    createInvoiceDTO: CreateInvoiceDTO,
  ) {
    return this.invoicesService.createInvoice(
      createInvoiceDTO.visit_id,
      createInvoiceDTO.total_amount,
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