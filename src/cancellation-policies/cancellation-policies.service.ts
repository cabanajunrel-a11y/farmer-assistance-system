
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CancellationPolicy } from './cancellation-policy.entity.js';
import { CreateCancellationPolicyDto } from './dto/create-cancellation-policy.dto.js';
import { UpdateCancellationPolicyDto } from './dto/update-cancellation-policy.dto.js';

import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

@Injectable()
export class CancellationPoliciesService {
  constructor(
    @InjectRepository(CancellationPolicy)
    private readonly policiesRepository: Repository<CancellationPolicy>,

    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createDto: CreateCancellationPolicyDto, userId: number) {
    const policy = this.policiesRepository.create(createDto);

    try {
      const savedPolicy = await this.policiesRepository.save(policy);

      await this.auditLogsService.record(
        userId, 'CREATE', 'cancellation_policies', savedPolicy.id,
      );

      return savedPolicy;
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'The specified assistance program does not exist',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return await this.policiesRepository.find();
  }

  async findOne(id: number) {
    const policy = await this.policiesRepository.findOne({
      where: { id },
    });

    if (!policy) {
      throw new NotFoundException('Cancellation policy not found');
    }

    return policy;
  }

  async update(
    id: number,
    updateDto: UpdateCancellationPolicyDto,
    userId: number,
  ) {
    const policy = await this.findOne(id);

    Object.assign(policy, updateDto);

    try {
      const updatedPolicy = await this.policiesRepository.save(policy);

      await this.auditLogsService.record(
        userId, 'UPDATE', 'cancellation_policies', updatedPolicy.id,
      );

      return updatedPolicy;
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'The specified assistance program does not exist',
        );
      }
      throw error;
    }
  }

  async remove(id: number, userId: number) {
    const policy = await this.findOne(id);

    await this.policiesRepository.remove(policy);

    await this.auditLogsService.record(
      userId, 'DELETE', 'cancellation_policies', id,
    );

    return {
      message: 'Cancellation policy deleted successfully',
    };
  }
}
