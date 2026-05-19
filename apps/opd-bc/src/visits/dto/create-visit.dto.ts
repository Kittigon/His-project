import { IsUUID } from 'class-validator';

export class CreateVisitDto {
    @IsUUID()
    patientId !: string;
}