
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DistributionItem } from './distribution-item.entity.js';
import { Distribution } from './distribution.entity.js';
import { DistributionItemsService } from './distribution-items.service.js';
import { DistributionItemsController } from './distribution-items.controller.js';

import { SupplyItem } from '../supply-items/supply-item.entity.js';
import { RequestItem } from '../request-items/request-item.entity.js';
import { StockMovement } from '../stock-movements/stock-movement.entity.js';
import { AuditLog } from '../audit-logs/audit-log.entity.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DistributionItem,
      Distribution,
      SupplyItem,
      RequestItem,
      StockMovement,
      AuditLog,
    ]),
    AuthorizationPoliciesModule,
  ],
  providers: [DistributionItemsService],
  controllers: [DistributionItemsController],
  exports: [DistributionItemsService],
})
export class DistributionItemsModule {}
