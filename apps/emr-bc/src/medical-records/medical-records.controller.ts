import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';

import { MedicalRecordsService } from './medical-records.service';
import { CreateMedicalRecordDTO } from './dto/create-medical-record.dto';

@Controller('medical-records')
export class MedicalRecordsController {
  constructor(
    private readonly medicalRecordsService: MedicalRecordsService,
  ) {}

  @Post()
  create(
    @Body()
    createMedicalRecordDTO: CreateMedicalRecordDTO,
  ) {
    return this.medicalRecordsService.create(
      createMedicalRecordDTO,
    );
  }

  @Get()
  findAll() {
    return this.medicalRecordsService.findAll();
  }
}