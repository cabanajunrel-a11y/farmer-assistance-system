
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';

import { StockMovement } from './stock-movement.entity.js';
import { SupplyItem } from '../supply-items/supply-item.entity.js';
import { AuditLog } from '../audit-logs/audit-log.entity.js';

import { CreateStockMovementDto } from './dto/create-stock-movement.dto.js';

@Injectable()
export class StockMovementsService {
  constructor(
    @InjectRepository(StockMovement)
    private readonly stockMovementsRepository: Repository<StockMovement>,

    private readonly dataSource: DataSource,
  ) {}

  async create(createDto: CreateStockMovementDto, userId: number) {
    return await this.dataSource.transaction(async (manager) => {
      if (createDto.distributionId) {
        throw new ConflictException(
          'Distribution-linked stock movements are recorded automatically through the Distribution Items workflow.',
        );
      }

      const supplyItem = await manager.findOne(SupplyItem, {
        where: { id: createDto.supplyItemId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!supplyItem) {
        throw new NotFoundException('Supply item not found');
      }

      if (createDto.movementType === 'IN') {
        supplyItem.quantityOnHand += createDto.quantity;
      } else if (createDto.movementType === 'OUT') {
        if (supplyItem.quantityOnHand < createDto.quantity) {
          throw new ConflictException(
            `Insufficient stock. Available quantity: ${supplyItem.quantityOnHand}`,
          );
        }

        supplyItem.quantityOnHand -= createDto.quantity;
      }

      await manager.save(SupplyItem, supplyItem);

      const movement = manager.create(StockMovement, {
        supplyItemId: createDto.supplyItemId,
        movementType: createDto.movementType,
        quantity: createDto.quantity,
        distributionId: createDto.distributionId,
        remarks: createDto.remarks,
        recordedBy: userId,
      });

      const savedMovement = await manager.save(
        StockMovement,
        movement,
      );

      const auditLog = manager.create(AuditLog, {
        userId,
        action: 'CREATE',
        entity: 'stock_movements',
        entityId: savedMovement.id,
      });

      await manager.save(AuditLog, auditLog);

      return savedMovement;
    });
  }

  async findAll() {
    return await this.stockMovementsRepository.find();
  }

  async findOne(id: number) {
    const movement = await this.stockMovementsRepository.findOne({
      where: { id },
    });

    if (!movement) {
      throw new NotFoundException('Stock movement not found');
    }

    return movement;
  }

  async update(
    _id: number,
    _updateDto: import('./dto/update-stock-movement.dto.js').UpdateStockMovementDto,
  ) {
    throw new ConflictException(
      'Updating stock movement records is disabled to protect inventory history.',
    );
  }

  async remove(_id: number) {
    throw new ConflictException(
      'Deleting stock movement records is disabled to protect inventory history.',
    );
  }
}
