import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicalRecordDTO } from './create-medical-record.dto';

export class UpdateMedicalRecordDTO extends PartialType(CreateMedicalRecordDTO) {}
