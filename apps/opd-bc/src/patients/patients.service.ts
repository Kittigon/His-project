import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreatePatientDTO } from './dto/create-patient.dto';
import { UpdatePatientDTO } from './dto/update-patient.dto';
import { PatientEntity } from './entities/patient.entity';


@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(PatientEntity)
    private readonly patientRepository: Repository<PatientEntity>,
  ) { }

  create(createPatientDTO: CreatePatientDTO) {
    const patient = this.patientRepository.create(createPatientDTO);

    return this.patientRepository.save(patient);
  }

  findAll() {
    return this.patientRepository.find();
  }

  async findOne(id: string) {
    const patient = await this.patientRepository.findOne({
      where: { id },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return patient;
  }

  async update(id: string, updatePatientDTO: UpdatePatientDTO) {
    await this.findOne(id);

    await this.patientRepository.update(id, updatePatientDTO);

    return this.findOne(id);
  }

  async remove(id: string) {
    const patient = await this.findOne(id);

    await this.patientRepository.delete(id);

    return patient;
  }
}