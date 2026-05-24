import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    Index,
} from 'typeorm';

@Entity('medical_records')
@Index('uq_medical_records_visit_id', ['visit_id'], { unique: true })
export class MedicalRecordEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    visit_id!: string;

    @Column('text')
    diagnosis!: string;

    @Column('text')
    treatment_note!: string;

    @Column()
    doctor_id!: string;

    @Column('decimal')
    treatment_cost!: number;
}