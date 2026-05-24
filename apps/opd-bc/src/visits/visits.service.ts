import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { CreateVisitDTO } from './dto/create-visit.dto';
import { VisitEntity, VisitStatus } from './entities/visit.entity';

import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';

@Injectable()
export class VisitsService {
  constructor(
    @InjectRepository(VisitEntity)
    private readonly visitRepository: Repository<VisitEntity>,

    @Inject('HIS_SERVICE')
    private client: ClientProxy,
  ) { }

  async create(createVisitDTO: CreateVisitDTO) {

    const visit = this.visitRepository.create({
      ...createVisitDTO,
      status: VisitStatus.OPEN,
    });

    const savedVisit = await this.visitRepository.save(visit);

    await this.client.emit('visit.created', {
      visitId: savedVisit.id,
      patientId: savedVisit.patient_id,
      timestamp: new Date(),
    });

    console.log('EMIT visit.created');

    return savedVisit;
  }

  findAll() {
    return this.visitRepository.find();
  }

  async findOne(id: string) {
    const visit = await this.visitRepository.findOne({
      where: { id },
    });

    if (!visit) {
      throw new NotFoundException('Visit not found');
    }

    return visit;
  }

  async closeVisit(id: string) {
    const visit = await this.findOne(id);

    console.log('CLOSE VISIT', visit.id);

    if (visit.status === VisitStatus.CLOSED) {
      return visit;
    } 

    visit.status = VisitStatus.CLOSED;

    return this.visitRepository.save(visit);
  }
}