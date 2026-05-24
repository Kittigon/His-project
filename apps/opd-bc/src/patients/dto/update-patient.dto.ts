import { PartialType } from '@nestjs/mapped-types';
import { CreatePatientDTO } from './create-patient.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePatientDTO extends PartialType(CreatePatientDTO) {
  @ApiPropertyOptional()
  hn?: string;

  @ApiPropertyOptional()
  first_name?: string;

  @ApiPropertyOptional()
  last_name?: string;

  @ApiPropertyOptional()
  id_card?: string;
}
