import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import {
  InvoiceEntity,
  InvoiceStatus,
} from './entities/invoice.entity'; 

import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';

@Injectable()
export class InvoicesService { 
  constructor(
    @InjectRepository(InvoiceEntity)
    private readonly invoiceRepository: Repository<InvoiceEntity>,

    @Inject('OPD_SERVICE')
    private client: ClientProxy,
  ) { }

  async createInvoice(
    visitId: string,
    totalAmount: number,
  ) {
    const invoice = this.invoiceRepository.create({
      visit_id: visitId,
      total_amount: totalAmount,
      status: InvoiceStatus.PENDING,
    });

    return this.invoiceRepository.save(invoice);
  }

  findAll() {
    return this.invoiceRepository.find();
  }

  async findOne(id: string) {
    const invoice = await this.invoiceRepository.findOne({
      where: { id },
    });

    if (!invoice) {
      throw new NotFoundException(
        'Invoice not found',
      );
    }

    return invoice;
  }

  async payInvoice(id: string) {
    const invoice = await this.findOne(id);

    if (invoice.status === InvoiceStatus.PAID) {
      return {
        message: 'Invoice already paid'
      };
    }

    invoice.status = InvoiceStatus.PAID;

    const updatedInvoice = await this.invoiceRepository.save(invoice);

    await this.client.emit('invoice.paid', {
      visitId: invoice.visit_id,
      invoiceId: invoice.id,
      status: 'PAID',
    });
    console.log('EMIT invoice.paid');
    return updatedInvoice;
  }

  async remove(id: string) {
    const invoice = await this.findOne(id);

    await this.invoiceRepository.delete(id);

    return invoice;
  }
}