import { IsUUID } from 'class-validator';

export class CreateVisitDTO {
    @IsUUID()
    patient_id!: string;
}