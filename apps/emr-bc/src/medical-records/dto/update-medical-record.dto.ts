import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicalRecordDTO } from './create-medical-record.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateMedicalRecordDTO extends PartialType(CreateMedicalRecordDTO) {
	@ApiPropertyOptional()
	visit_id?: string;

	@ApiPropertyOptional()
	diagnosis?: string;

	@ApiPropertyOptional()
	treatment_note?: string;

	@ApiPropertyOptional()
	doctor_id?: string;

	@ApiPropertyOptional()
	treatment_cost?: number;
}
