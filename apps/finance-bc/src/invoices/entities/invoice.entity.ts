import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    Index,
} from 'typeorm';

export enum InvoiceStatus {
    PENDING = 'PENDING',
    PAID = 'PAID',
}

@Entity('invoices')
@Index('uq_invoices_visit_id', ['visit_id'], { unique: true })
export class InvoiceEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    visit_id!: string;

    @Column({
        type: 'decimal',
    })
    total_amount!: number;

    @Column({
        type: 'enum',
        enum: InvoiceStatus,
        default: InvoiceStatus.PENDING,
    })
    status!: InvoiceStatus;
}