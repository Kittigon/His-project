import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum VisitStatus {
    OPEN = 'OPEN',
    CLOSED = 'CLOSED',
}

@Entity('visit')
export class VisitEntity {
    @PrimaryGeneratedColumn('uuid')
    id !: string;

    @Column()
    patientId !: string;

    @Column({
        type: 'timestamptz',
        default: () => 'now()',
    })
    visitDate !: Date;

    @Column({
        type: 'enum',
        enum: VisitStatus,
        default: VisitStatus.OPEN,
    })
    status !: VisitStatus;
}