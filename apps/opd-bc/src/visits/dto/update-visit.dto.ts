import { PartialType } from '@nestjs/mapped-types';
import { CreateVisitDTO } from './create-visit.dto';

export class UpdateVisitDTO extends PartialType(CreateVisitDTO) {}
