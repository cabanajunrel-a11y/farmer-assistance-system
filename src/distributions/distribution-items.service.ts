
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';

import { DistributionItem } from './distribution-item.entity.js';
import { Distribution } from './distribution.entity.js';
import { SupplyItem } from '../supply-items/supply-item.entity.js';
import { RequestItem } from '../request-items/request-item.entity.js';
import { AssistanceRequest } from '../assistance-requests/assistance-request.entity.js';
import { StockMovement } from '../stock-movements/stock-movement.entity.js';
import { AuditLog } from '../audit-logs/audit-log.entity.js';

import { CreateDistributionItemDto } from './dto/create-distribution-item.dto.js';

@Injectable()
export class DistributionItemsService {
  constructor(
    @InjectRepository(DistributionItem)
    private readonly distributionItemsRepository: Repository<DistributionItem>,

    private readonly dataSource: DataSource,
  ) {}

  async create(createDto: CreateDistributionItemDto) {
    return await this.dataSource.transaction(async (manager) => {
      if (createDto.quantityRelease <= 0) {
        throw new ConflictException(
          'Release quantity must be greater than zero',
        );
      }

      const distribution = await manager.findOne(Distribution, {
        where: { id: createDto.distributionId },
      });

      if (!distribution) {
        throw new NotFoundException('Distribution not found');
      }

      const request = await manager.findOne(AssistanceRequest, {
        where: { id: distribution.releaseId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!request) {
        throw new NotFoundException('Assistance request not found');
      }

      if (request.status !== 'Approved') {
        throw new ConflictException(
          'Only approved assistance requests can receive released supplies.',
        );
      }

      const requestItem = await manager.findOne(RequestItem, {
        where: {
          requestId: distribution.releaseId,
          supplyItemId: createDto.supplyItemId,
        },
        lock: { mode: 'pessimistic_write' },
      });

      if (!requestItem) {
        throw new ConflictException(
          'No matching supply item was found in the assistance request',
        );
      }

      const distributions = await manager.find(Distribution, {
        where: { releaseId: distribution.releaseId },
      });

      const distributionIds = distributions.map((d) => d.id);

      const previousItems: DistributionItem[] =
        distributionIds.length > 0
          ? await manager.find(DistributionItem, {
              where: {
                distributionId: In(distributionIds),
                supplyItemId: createDto.supplyItemId,
              },
            })
          : [];

      const totalReleased = previousItems.reduce(
        (total, item) => total + item.quantityRelease,
        0,
      );

      const remainingApproved =
        requestItem.quantityApproved - totalReleased;

      if (createDto.quantityRelease > remainingApproved) {
        throw new ConflictException(
          `Release exceeds remaining approved quantity. Remaining quantity: ${remainingApproved}`,
        );
      }

      const supplyItem = await manager.findOne(SupplyItem, {
        where: { id: createDto.supplyItemId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!supplyItem) {
        throw new NotFoundException('Supply item not found');
      }

      if (!supplyItem.isActive) {
        throw new ConflictException('Supply item is inactive');
      }

      if (supplyItem.quantityOnHand < createDto.quantityRelease) {
        throw new ConflictException(
          'Insufficient stock. Available quantity: ' +
            supplyItem.quantityOnHand,
        );
      }

      // Deduct inventory.
      supplyItem.quantityOnHand -= createDto.quantityRelease;
      await manager.save(SupplyItem, supplyItem);

      // Save distribution item.
      const item = manager.create(DistributionItem, {
        distributionId: createDto.distributionId,
        supplyItemId: createDto.supplyItemId,
        quantityRelease: createDto.quantityRelease,
      });

      const savedItem = await manager.save(DistributionItem, item);

      // Automatically record stock movement.
      const stockMovement = manager.create(StockMovement, {
        supplyItemId: createDto.supplyItemId,
        distributionId: distribution.id,
        recordedBy: distribution.releaseBy,
        movementType: 'OUT',
        quantity: createDto.quantityRelease,
        remarks: 'Automatic stock deduction from distribution',
      });

      await manager.save(StockMovement, stockMovement);

      // Automatically record audit log.
      const auditLog = manager.create(AuditLog, {
        userId: distribution.releaseBy,
        action: 'CREATE',
        entity: 'distribution_items',
        entityId: savedItem.id,
      });

      await manager.save(AuditLog, auditLog);

      // Check whether every approved request item is fully released.
      const allRequestItems = await manager.find(RequestItem, {
        where: { requestId: request.id },
      });

      const allDistributions = await manager.find(Distribution, {
        where: { releaseId: request.id },
      });

      const allDistributionIds = allDistributions.map((d) => d.id);

      const allReleasedItems =
        allDistributionIds.length > 0
          ? await manager.find(DistributionItem, {
              where: {
                distributionId: In(allDistributionIds),
              },
            })
          : [];

      const releasedBySupplyItem = new Map<number, number>();

      for (const releasedItem of allReleasedItems) {
        const currentQuantity =
          releasedBySupplyItem.get(releasedItem.supplyItemId) ?? 0;

        releasedBySupplyItem.set(
          releasedItem.supplyItemId,
          currentQuantity + releasedItem.quantityRelease,
        );
      }

      const allItemsCompleted =
        allRequestItems.length > 0 &&
        allRequestItems.every((requestItem) => {
          const releasedQuantity =
            releasedBySupplyItem.get(requestItem.supplyItemId) ?? 0;

          return releasedQuantity >= requestItem.quantityApproved;
        });

      if (allItemsCompleted) {
        request.status = 'Completed';
        await manager.save(AssistanceRequest, request);

        const completionLog = manager.create(AuditLog, {
          userId: distribution.releaseBy,
          action: 'UPDATE',
          entity: 'assistance_requests',
          entityId: request.id,
        });

        await manager.save(AuditLog, completionLog);
      }

      return savedItem;
    });
  }

  async findAll() {
    return await this.distributionItemsRepository.find();
  }

  async findOne(id: number) {
    const item = await this.distributionItemsRepository.findOne({
      where: { id },
    });

    if (!item) {
      throw new NotFoundException('Distribution item not found');
    }

    return item;
  }

  async update(
    _id: number,
    _updateDto: import('./dto/update-distribution-item.dto.js').UpdateDistributionItemDto,
  ) {
    throw new ConflictException(
      'Updating released quantities is disabled to protect inventory records.',
    );
  }

  async remove(_id: number) {
    throw new ConflictException(
      'Deleting released items is disabled to protect inventory records.',
    );
  }
}
