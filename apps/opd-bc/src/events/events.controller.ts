import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { VisitsService } from '../visits/visits.service';

@Controller()
export class EventsController {
    constructor(private readonly visitsService: VisitsService) {}

    @EventPattern('invoice.paid')
    async handleInvoicePaid(
        @Payload() data: { visitId: string },
    ) {

        console.log('OPD RECEIVE invoice.paid');

        console.log(data);

        await this.visitsService.closeVisit(data.visitId);
    }
}