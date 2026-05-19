import {
    IsNotEmpty,
    IsUUID,
} from 'class-validator';

export class CreateMedicalRecordDto {
    @IsUUID()
    visitId ! : string;

    @IsNotEmpty()
    diagnosis !: string;

    @IsNotEmpty()
    treatmentNote !: string;

    @IsNotEmpty()
    doctorId !: string;
}