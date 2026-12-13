
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SupplyItem } from './supply-item.entity.js';
import { CreateSupplyItemDto } from './dto/create-supply-item.dto.js';
import { UpdateSupplyItemDto } from './dto/update-supply-item.dto.js';
import { AuditLog } from '../audit-logs/audit-log.entity.js';

@Injectable()
export class SupplyItemsService {
  constructor(
    @InjectRepository(SupplyItem)
    private readonly supplyItemsRepository: Repository<SupplyItem>,

    @InjectRepository(AuditLog)
    private readonly auditLogsRepository: Repository<AuditLog>,
  ) {}

  async create(createDto: CreateSupplyItemDto, userId: number) {
    const item = this.supplyItemsRepository.create(createDto);
    const savedItem = await this.supplyItemsRepository.save(item);

    const auditLog = this.auditLogsRepository.create({
      userId,
      action: 'CREATE',
      entity: 'supply_items',
      entityId: savedItem.id,
    });

    await this.auditLogsRepository.save(auditLog);

    return savedItem;
  }

  async findAll() {
    return await this.supplyItemsRepository.find();
  }

  async findOne(id: number) {
    const item = await this.supplyItemsRepository.findOne({
      where: { id },
    });

    if (!item) {
      throw new NotFoundException('Supply item not found');
    }

    return item;
  }

  async update(
    id: number,
    updateDto: UpdateSupplyItemDto,
    userId: number,
  ) {
    const item = await this.findOne(id);

    Object.assign(item, updateDto);

    const updatedItem = await this.supplyItemsRepository.save(item);

    const auditLog = this.auditLogsRepository.create({
      userId,
      action: 'UPDATE',
      entity: 'supply_items',
      entityId: updatedItem.id,
    });

    await this.auditLogsRepository.save(auditLog);

    return updatedItem;
  }

  async remove(id: number, userId: number) {
    const item = await this.findOne(id);

    try {
      await this.supplyItemsRepository.remove(item);
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'Cannot delete this supply item because it is used in other records',
        );
      }

      throw error;
    }

    const auditLog = this.auditLogsRepository.create({
      userId,
      action: 'DELETE',
      entity: 'supply_items',
      entityId: id,
    });

    await this.auditLogsRepository.save(auditLog);

    return {
      message: 'Supply item deleted successfully',
    };
  }
}
