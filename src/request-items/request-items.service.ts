
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { RequestItem } from './request-item.entity.js';
import { Distribution } from '../distributions/distribution.entity.js';
import { DistributionItem } from '../distributions/distribution-item.entity.js';

import { CreateRequestItemDto } from './dto/create-request-item.dto.js';
import { UpdateRequestItemDto } from './dto/update-request-item.dto.js';

@Injectable()
export class RequestItemsService {
  constructor(
    @InjectRepository(RequestItem)
    private readonly requestItemsRepository: Repository<RequestItem>,

    @InjectRepository(Distribution)
    private readonly distributionsRepository: Repository<Distribution>,

    @InjectRepository(DistributionItem)
    private readonly distributionItemsRepository: Repository<DistributionItem>,
  ) {}

  async create(createDto: CreateRequestItemDto) {
    const item = this.requestItemsRepository.create(createDto);

    try {
      return await this.requestItemsRepository.save(item);
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'The specified assistance request or supply item does not exist',
        );
      }

      throw error;
    }
  }

  async findAll() {
    return await this.requestItemsRepository.find();
  }

  async findOne(id: number) {
    const item = await this.requestItemsRepository.findOne({
      where: { id },
    });

    if (!item) {
      throw new NotFoundException('Request item not found');
    }

    return item;
  }

  private async getReleasedQuantity(item: RequestItem) {
    const distributions = await this.distributionsRepository.find({
      where: { releaseId: item.requestId },
    });

    if (distributions.length === 0) {
      return 0;
    }

    const distributionIds = distributions.map(
      (distribution) => distribution.id,
    );

    const releasedItems = await this.distributionItemsRepository
      .createQueryBuilder('item')
      .where('item.distributionId IN (:...distributionIds)', {
        distributionIds,
      })
      .andWhere('item.supplyItemId = :supplyItemId', {
        supplyItemId: item.supplyItemId,
      })
      .getMany();

    return releasedItems.reduce(
      (total, released) => total + released.quantityRelease,
      0,
    );
  }

  async update(id: number, updateDto: UpdateRequestItemDto) {
    const item = await this.findOne(id);

    const releasedQuantity = await this.getReleasedQuantity(item);

    const newApprovedQuantity =
      updateDto.quantityApproved ?? item.quantityApproved;

    if (newApprovedQuantity < releasedQuantity) {
      throw new ConflictException(
        `Approved quantity cannot be lower than the quantity already released (${releasedQuantity}).`,
      );
    }

    Object.assign(item, updateDto);

    try {
      return await this.requestItemsRepository.save(item);
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'The specified assistance request or supply item does not exist',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    const item = await this.findOne(id);

    const releasedQuantity = await this.getReleasedQuantity(item);

    if (releasedQuantity > 0) {
      throw new ConflictException(
        'Deleting request items with released supplies is disabled to protect inventory records.',
      );
    }

    await this.requestItemsRepository.remove(item);

    return {
      message: 'Request item deleted successfully',
    };
  }
}
