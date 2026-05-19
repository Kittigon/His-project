import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('patient')
export class PatientEntity {
    @PrimaryGeneratedColumn('uuid')
    id !: string;

    @Column({ unique: true })
    hn !: string;

    @Column()
    firstName !: string;

    @Column()
    lastName !: string;

    @Column()
    idCard !: string;
}