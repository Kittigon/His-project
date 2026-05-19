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

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(InvoiceEntity)
    private readonly invoiceRepository: Repository<InvoiceEntity>,
  ) { }

  async createInvoice(
    visitId: string,
    totalAmount: number,
  ) {
    const invoice = this.invoiceRepository.create({
      visitId,
      totalAmount,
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
        message: 'Invoice already paid',
        invoice,
      };
    }

    invoice.status = InvoiceStatus.PAID;

    return this.invoiceRepository.save(invoice);
  }

  async remove(id: string) {
    const invoice = await this.findOne(id);

    await this.invoiceRepository.delete(id);

    return invoice;
  }
}