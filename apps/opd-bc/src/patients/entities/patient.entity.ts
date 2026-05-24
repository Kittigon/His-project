import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('patients')
@Index('uq_patients_hn', ['hn'], { unique: true })
export class PatientEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    hn!: string;

    @Column()
    first_name!: string;

    @Column()
    last_name!: string;

    @Column()
    id_card!: string;
}