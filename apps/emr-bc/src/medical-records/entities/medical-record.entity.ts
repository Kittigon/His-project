import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
} from 'typeorm';

@Entity('medical_record')
export class MedicalRecordEntity {
    @PrimaryGeneratedColumn('uuid')
    id !: string;

    @Column({unique: true})
    visitId !: string;

    @Column('text')
    diagnosis !: string;

    @Column('text')
    treatmentNote !: string;

    @Column()
    doctorId !: string;
}