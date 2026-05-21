import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';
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

  async create(createMedicalRecordDto: CreateMedicalRecordDto) {
    const record = this.medicalRecordRepository.create(
      createMedicalRecordDto,
    );

    const existing = await this.medicalRecordRepository.findOne({
      where: { visitId: createMedicalRecordDto.visitId },
    });

    if (existing) {
      throw new Error('Medical record for this visit already exists');
    }

    const savedRecord = await this.medicalRecordRepository.save(record);
    
    await this.client.emit('treatment.completed', {
        visitId: savedRecord.visitId,
        recordId: savedRecord.id,
      });
    console.log('EMIT treatment.completed');

    return savedRecord;
  }

  findAll() {
    return this.medicalRecordRepository.find();
  }
}