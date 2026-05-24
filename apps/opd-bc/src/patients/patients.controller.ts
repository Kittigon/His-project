import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';

import { PatientsService } from './patients.service';
import { CreatePatientDTO } from './dto/create-patient.dto';
import { UpdatePatientDTO } from './dto/update-patient.dto';

@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Post()
  create(@Body() createPatientDTO: CreatePatientDTO) {
    return this.patientsService.create(createPatientDTO);
  }

  @Get()
  findAll() {
    return this.patientsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.patientsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePatientDTO: UpdatePatientDTO,
  ) {
    return this.patientsService.update(id, updatePatientDTO);
  }

  @Delete(':id')    
  remove(@Param('id') id: string) {
    return this.patientsService.remove(id);
  }
}