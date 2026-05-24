import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

import { MedicalRecordsService } from './medical-records.service';
import { CreateMedicalRecordDTO } from './dto/create-medical-record.dto';

@ApiTags('medical-records')
@Controller('medical-records')
export class MedicalRecordsController {
  constructor(
    private readonly medicalRecordsService: MedicalRecordsService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a medical record for a visit' })
  @ApiResponse({ status: 201, description: 'Medical record created' })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  create(
    @Body()
    createMedicalRecordDTO: CreateMedicalRecordDTO,
  ) {
    return this.medicalRecordsService.create(
      createMedicalRecordDTO,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get all medical records' })
  @ApiResponse({ status: 200, description: 'List of medical records' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  findAll() {
    return this.medicalRecordsService.findAll();
  }
}