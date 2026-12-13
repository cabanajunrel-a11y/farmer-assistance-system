
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AssistanceProgram } from './assistance-program.entity.js';
import { CreateAssistanceProgramDto } from './dto/create-assistance-program.dto.js';
import { UpdateAssistanceProgramDto } from './dto/update-assistance-program.dto.js';

import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

@Injectable()
export class AssistanceProgramsService {
  constructor(
    @InjectRepository(AssistanceProgram)
    private readonly programsRepository: Repository<AssistanceProgram>,

    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createDto: CreateAssistanceProgramDto, userId: number) {
    if (createDto.endDate < createDto.startDate) {
      throw new ConflictException(
        'End date cannot be earlier than start date',
      );
    }

    const program = this.programsRepository.create(createDto);
    const savedProgram = await this.programsRepository.save(program);

    await this.auditLogsService.record(
      userId, 'CREATE', 'assistance_programs', savedProgram.id,
    );

    return savedProgram;
  }

  async findAll() {
    return await this.programsRepository.find();
  }

  async findOne(id: number) {
    const program = await this.programsRepository.findOne({
      where: { id },
    });

    if (!program) {
      throw new NotFoundException('Assistance program not found');
    }

    return program;
  }

  async update(
    id: number,
    updateDto: UpdateAssistanceProgramDto,
    userId: number,
  ) {
    const program = await this.findOne(id);

    const newStartDate = updateDto.startDate ?? program.startDate;
    const newEndDate = updateDto.endDate ?? program.endDate;

    if (newEndDate < newStartDate) {
      throw new ConflictException(
        'End date cannot be earlier than start date',
      );
    }

    Object.assign(program, updateDto);

    const updatedProgram = await this.programsRepository.save(program);

    await this.auditLogsService.record(
      userId, 'UPDATE', 'assistance_programs', updatedProgram.id,
    );

    return updatedProgram;
  }

  async remove(id: number, userId: number) {
    const program = await this.findOne(id);

    await this.programsRepository.remove(program);

    await this.auditLogsService.record(
      userId, 'DELETE', 'assistance_programs', id,
    );

    return { message: 'Assistance program deleted successfully' };
  }
}
