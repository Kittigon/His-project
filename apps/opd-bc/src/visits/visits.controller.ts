import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

import { VisitsService } from './visits.service';
import { CreateVisitDTO } from './dto/create-visit.dto';

@ApiTags('visits')
@Controller('visits')
export class VisitsController {
  constructor(private readonly visitsService: VisitsService) {}
  
  @Post()
  @ApiOperation({ summary: 'Create a new visit' })
  @ApiResponse({ status: 201, description: 'Visit created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  create(@Body() createVisitDTO: CreateVisitDTO) {
    return this.visitsService.create(createVisitDTO);
  }

  @Get()
  @ApiOperation({ summary: 'Get all visits' })
  @ApiResponse({ status: 200, description: 'List of visits' })
  findAll() {
    return this.visitsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get visit by ID' })
  @ApiParam({ name: 'id', description: 'Visit UUID' })
  @ApiResponse({ status: 200, description: 'Visit found' })
  @ApiResponse({ status: 404, description: 'Visit not found' })
  findOne(@Param('id') id: string) {
    return this.visitsService.findOne(id);
  }

  @Patch(':id/close')
  @ApiOperation({ summary: 'Close a visit' })
  @ApiParam({ name: 'id', description: 'Visit UUID' })
  @ApiResponse({ status: 200, description: 'Visit closed successfully' })
  @ApiResponse({ status: 404, description: 'Visit not found' })
  closeVisit(@Param('id') id: string) {
    return this.visitsService.closeVisit(id);
  }
}