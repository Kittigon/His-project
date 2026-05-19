import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';
import { MedicalRecordEntity } from './entities/medical-record.entity';

@Injectable()
export class MedicalRecordsService {
  constructor(
    @InjectRepository(MedicalRecordEntity)
    private readonly medicalRecordRepository: Repository<MedicalRecordEntity>,
  ) {}

  create(createMedicalRecordDto: CreateMedicalRecordDto) {
    const record = this.medicalRecordRepository.create(
      createMedicalRecordDto,
    );

    return this.medicalRecordRepository.save(record);
  }

  findAll() {
    return this.medicalRecordRepository.find();
  }
}