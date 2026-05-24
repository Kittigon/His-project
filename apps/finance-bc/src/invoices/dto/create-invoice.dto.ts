import {
    IsUUID,
    IsNumber,
} from 'class-validator';

export class CreateInvoiceDTO {
    @IsUUID()
    visit_id!: string;

    @IsNumber()
    total_amount!: number;
}