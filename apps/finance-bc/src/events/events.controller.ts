import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class EventsController {

    @EventPattern('treatment.completed')
    handleTreatmentCompleted(@Payload() data: any) {

        console.log('FINANCE RECEIVE treatment.completed');

        console.log(data);
    }
}