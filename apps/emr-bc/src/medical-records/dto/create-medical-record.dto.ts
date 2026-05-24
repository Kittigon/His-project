import {
    IsNotEmpty,
    IsNumber,
    IsUUID,
} from 'class-validator';

export class CreateMedicalRecordDTO {
    @IsUUID()
    visit_id!: string;

    @IsNotEmpty()
    diagnosis!: string;

    @IsNotEmpty()
    treatment_note!: string;

    @IsNotEmpty()
    doctor_id!: string;

    @IsNumber()
    treatment_cost!: number;
}