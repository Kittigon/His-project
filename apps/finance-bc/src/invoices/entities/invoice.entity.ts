import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
} from 'typeorm';

export enum InvoiceStatus {
    PENDING = 'PENDING',
    PAID = 'PAID',
}

@Entity('invoice')
export class InvoiceEntity {
    @PrimaryGeneratedColumn('uuid')
    id !: string;

    @Column({unique: true})
    visitId !: string;

    @Column({
        type: 'decimal',
    })
    totalAmount !: number;

    @Column({
        type: 'enum',
        enum: InvoiceStatus,
        default: InvoiceStatus.PENDING,
    })
    status !: InvoiceStatus;
}