import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum VisitStatus {
    OPEN = 'OPEN',
    CLOSED = 'CLOSED',
}

@Entity('visits')
export class VisitEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    patient_id!: string;

    @Column({
        type: 'timestamptz',
        default: () => 'now()',
    })
    visit_date!: Date;

    @Column({
        type: 'enum',
        enum: VisitStatus,
        default: VisitStatus.OPEN,
    })
    status!: VisitStatus;
}