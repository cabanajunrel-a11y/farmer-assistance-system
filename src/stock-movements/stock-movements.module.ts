
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { StockMovement } from './stock-movement.entity.js';
import { SupplyItem } from '../supply-items/supply-item.entity.js';
import { AuditLog } from '../audit-logs/audit-log.entity.js';

import { StockMovementsService } from './stock-movements.service.js';
import { StockMovementsController } from './stock-movements.controller.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StockMovement,
      SupplyItem,
      AuditLog,
    ]),
    AuthorizationPoliciesModule,
  ],
  providers: [StockMovementsService],
  controllers: [StockMovementsController],
  exports: [StockMovementsService],
})
export class StockMovementsModule {}
