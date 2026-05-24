import { PartialType } from '@nestjs/mapped-types';
import { CreateVisitDTO } from './create-visit.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateVisitDTO extends PartialType(CreateVisitDTO) {
  @ApiPropertyOptional()
  patient_id?: string;
}
