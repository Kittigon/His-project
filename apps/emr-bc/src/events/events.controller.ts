import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class EventsController {
    @EventPattern('visit.created')
    handleVisitCreated(@Payload() data: any) {
        console.log(' EMR RECEIVE visit.created');
        console.log('Data:', JSON.stringify(data, null, 2));
    }
}