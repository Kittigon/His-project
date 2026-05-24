import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { CreateMedicalRecordDTO } from './dto/create-medical-record.dto';
import { MedicalRecordEntity } from './entities/medical-record.entity';

import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';

@Injectable()
export class MedicalRecordsService {
  constructor(
    @InjectRepository(MedicalRecordEntity)
    private readonly medicalRecordRepository: Repository<MedicalRecordEntity>,

    @Inject('FINANCE_SERVICE')
    private client: ClientProxy,
  ) { }

  async create(createMedicalRecordDTO: CreateMedicalRecordDTO) {
    const record = this.medicalRecordRepository.create(
      createMedicalRecordDTO,
    );

    
    const existing = await this.medicalRecordRepository.findOne({
      where: { visit_id: createMedicalRecordDTO.visit_id },
    });

    if (existing) {
      throw new Error('Medical record for this visit already exists');
    }

    const savedRecord = await this.medicalRecordRepository.save(record);
    
    await this.client.emit('treatment.completed', {
        visitId: savedRecord.visit_id,
        recordId: savedRecord.id,
        treatmentCost: savedRecord.treatment_cost,
      });
    console.log('EMIT treatment.completed');

    return savedRecord;
  }

  findAll() {
    return this.medicalRecordRepository.find();
  }
}