import {
    IsUUID,
    IsNumber,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInvoiceDTO {
    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', format: 'uuid', description: 'Visit UUID' })
    @IsUUID()
    visit_id!: string;

    @ApiProperty({ example: 1500.75, description: 'Total invoice amount', type: Number, format: 'double' })
    @IsNumber()
    total_amount!: number;
}