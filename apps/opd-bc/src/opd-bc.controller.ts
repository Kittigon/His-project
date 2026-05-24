import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { OpdBcService } from './opd-bc.service';

@ApiTags('health')
@Controller()
export class OpdBcController {
  constructor(private readonly opdBcService: OpdBcService) {}

  @Get()
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({ status: 200, description: 'Service is running' })
  getHello(): string {
    return this.opdBcService.getHello();
  }
}
