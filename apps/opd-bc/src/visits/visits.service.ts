import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { CreateVisitDto } from './dto/create-visit.dto';
import { VisitEntity, VisitStatus } from './entities/visit.entity';

@Injectable()
export class VisitsService {
  constructor(
    @InjectRepository(VisitEntity)
    private readonly visitRepository: Repository<VisitEntity>,
  ) { }

  create(createVisitDto: CreateVisitDto) {
    const visit = this.visitRepository.create({
      ...createVisitDto,
      status: VisitStatus.OPEN,
    });

    return this.visitRepository.save(visit);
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

    visit.status = VisitStatus.CLOSED;

    return this.visitRepository.save(visit);
  }
}