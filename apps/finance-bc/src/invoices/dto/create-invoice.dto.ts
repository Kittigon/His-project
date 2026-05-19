import {
    IsUUID,
    IsNumber,
} from 'class-validator';

export class CreateInvoiceDto {
    @IsUUID()
    visitId !: string;

    @IsNumber()
    totalAmount !: number;
}