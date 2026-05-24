import { PartialType } from '@nestjs/mapped-types';
import { CreateInvoiceDTO } from './create-invoice.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateInvoiceDTO extends PartialType(CreateInvoiceDTO) {
	@ApiPropertyOptional()
	visit_id?: string;

	@ApiPropertyOptional()
	total_amount?: number;
}
