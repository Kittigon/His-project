import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
} from '@nestjs/common';

import { VisitsService } from './visits.service';
import { CreateVisitDTO } from './dto/create-visit.dto';

@Controller('visits')
export class VisitsController {
  constructor(private readonly visitsService: VisitsService) {}
  
  @Post()
  create(@Body() createVisitDTO: CreateVisitDTO) {
    return this.visitsService.create(createVisitDTO);
  }

  @Get()
  findAll() {
    return this.visitsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.visitsService.findOne(id);
  }

  @Patch(':id/close')
  closeVisit(@Param('id') id: string) {
    return this.visitsService.closeVisit(id);
  }
}