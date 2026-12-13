
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AuditLog } from './audit-log.entity.js';
import { User } from '../users/user.entity.js';
import { CreateAuditLogDto } from './dto/create-audit-log.dto.js';

@Injectable()
export class AuditLogsService {
  constructor(
    @InjectRepository(AuditLog)
    private readonly auditLogsRepository: Repository<AuditLog>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(createDto: CreateAuditLogDto) {
    const user = await this.usersRepository.findOne({
      where: { id: createDto.userId },
    });

    if (!user) {
      throw new NotFoundException(
        'The specified user does not exist',
      );
    }

    const auditLog = this.auditLogsRepository.create(createDto);

    return this.auditLogsRepository.save(auditLog);
  }

  // Internal method for automatic audit logging
  async record(
    userId: number,
    action: string,
    entity: string,
    entityId: number,
  ) {
    const auditLog = this.auditLogsRepository.create({
      userId,
      action,
      entity,
      entityId,
    });

    return this.auditLogsRepository.save(auditLog);
  }

  async findAll() {
    return this.auditLogsRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number) {
    const auditLog = await this.auditLogsRepository.findOne({
      where: { id },
    });

    if (!auditLog) {
      throw new NotFoundException('Audit log not found');
    }

    return auditLog;
  }
}
