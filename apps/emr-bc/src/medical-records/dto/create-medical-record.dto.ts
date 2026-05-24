import {
    IsNotEmpty,
    IsNumber,
    IsUUID,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicalRecordDTO {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', format: 'uuid', description: 'Visit UUID' })
    @IsUUID()
    visit_id!: string;

    @ApiProperty({ example: 'Acute pharyngitis', description: 'Diagnosis text' })
    @IsNotEmpty()
    diagnosis!: string;

    @ApiProperty({ example: 'Prescribed antibiotics and rest', description: 'Treatment notes' })
    @IsNotEmpty()
    treatment_note!: string;

    @ApiProperty({ example: 'DR123', description: 'Doctor identifier' })
    @IsNotEmpty()
    doctor_id!: string;

    @ApiProperty({ example: 350.5, description: 'Treatment cost in THB', type: Number, format: 'double' })
    @IsNumber()
    treatment_cost!: number;
}