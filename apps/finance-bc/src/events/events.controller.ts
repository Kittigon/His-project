import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { InvoicesService } from '../invoices/invoices.service';

@Controller()
export class EventsController {

    constructor(
        private readonly invoicesService: InvoicesService,
    ) {}

    @EventPattern('treatment.completed')
    async handleTreatmentCompleted(
        @Payload() data: { visitId: string; treatmentCost: number },
    ) {
        console.log('FINANCE RECEIVE treatment.completed');

        const invoice = await this.invoicesService.createInvoice(
            data.visitId,
            data.treatmentCost,
        );
        console.log('Invoice created:', invoice.id);
    }
}