import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

import { InvoicesService } from './invoices.service';

import { CreateInvoiceDTO } from './dto/create-invoice.dto';

@ApiTags('invoices')
@Controller('invoices')
export class InvoicesController {
  constructor(
    private readonly invoicesService: InvoicesService,
  ) { }

  @Post()
  @ApiOperation({ summary: 'Create invoice for a visit' })
  @ApiResponse({ status: 201, description: 'Invoice created' })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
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
  @ApiOperation({ summary: 'List all invoices' })
  @ApiResponse({ status: 200, description: 'List of invoices' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  findAll() {
    return this.invoicesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get invoice by ID' })
  @ApiParam({ name: 'id', description: 'Invoice UUID' })
  @ApiResponse({ status: 200, description: 'Invoice found' })
  @ApiResponse({ status: 404, description: 'Invoice not found' })
  findOne(
    @Param('id')
    id: string,
  ) {
    return this.invoicesService.findOne(id);
  }

  // id = INVOICE_ID
  @Patch(':id/pay')
  @ApiOperation({ summary: 'Mark invoice as paid' })
  @ApiParam({ name: 'id', description: 'Invoice UUID' })
  @ApiResponse({ status: 200, description: 'Invoice marked as paid' })
  @ApiResponse({ status: 404, description: 'Invoice not found' })
  payInvoice(
    @Param('id')
    id: string,
  ) {
    return this.invoicesService.payInvoice(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete invoice' })
  @ApiParam({ name: 'id', description: 'Invoice UUID' })
  @ApiResponse({ status: 200, description: 'Invoice deleted successfully' })
  @ApiResponse({ status: 404, description: 'Invoice not found' })
  remove(
    @Param('id')
    id: string,
  ) {
    return this.invoicesService.remove(id);
  }
}