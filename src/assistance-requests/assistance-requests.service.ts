
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AssistanceRequest } from './assistance-request.entity.js';
import { CreateAssistanceRequestDto } from './dto/create-assistance-request.dto.js';
import { UpdateAssistanceRequestDto } from './dto/update-assistance-request.dto.js';
import { AuditLog } from '../audit-logs/audit-log.entity.js';

@Injectable()
export class AssistanceRequestsService {
  constructor(
    @InjectRepository(AssistanceRequest)
    private readonly requestsRepository: Repository<AssistanceRequest>,

    @InjectRepository(AuditLog)
    private readonly auditLogsRepository: Repository<AuditLog>,
  ) {}

  async create(createDto: CreateAssistanceRequestDto, userId: number) {
    const request = this.requestsRepository.create(createDto);

    try {
      const savedRequest = await this.requestsRepository.save(request);

      const auditLog = this.auditLogsRepository.create({
        userId,
        action: 'CREATE',
        entity: 'assistance_requests',
        entityId: savedRequest.id,
      });

      await this.auditLogsRepository.save(auditLog);

      return savedRequest;
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'The specified farmer or assistance program does not exist',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return await this.requestsRepository.find();
  }

  async findOne(id: number) {
    const request = await this.requestsRepository.findOne({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Assistance request not found');
    }

    return request;
  }

  async update(
    id: number,
    updateDto: UpdateAssistanceRequestDto,
    userId: number,
  ) {
    const request = await this.findOne(id);

    Object.assign(request, updateDto);

    if (
      updateDto.status === 'Approved' ||
      updateDto.status === 'Rejected'
    ) {
      request.reviewedAt = new Date();
    }

    try {
      const updatedRequest = await this.requestsRepository.save(request);

      const auditLog = this.auditLogsRepository.create({
        userId,
        action: 'UPDATE',
        entity: 'assistance_requests',
        entityId: updatedRequest.id,
      });

      await this.auditLogsRepository.save(auditLog);

      return updatedRequest;
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'The specified farmer, program, or reviewer does not exist',
        );
      }
      throw error;
    }
  }

  async remove(id: number, userId: number) {
    const request = await this.findOne(id);

    await this.requestsRepository.remove(request);

    const auditLog = this.auditLogsRepository.create({
      userId,
      action: 'DELETE',
      entity: 'assistance_requests',
      entityId: id,
    });

    await this.auditLogsRepository.save(auditLog);

    return {
      message: 'Assistance request deleted successfully',
    };
  }
}
