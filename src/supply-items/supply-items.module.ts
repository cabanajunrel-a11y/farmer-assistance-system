
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SupplyItem } from './supply-item.entity.js';
import { SupplyItemsService } from './supply-items.service.js';
import { SupplyItemsController } from './supply-items.controller.js';

import { AuditLog } from '../audit-logs/audit-log.entity.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SupplyItem,
      AuditLog,
    ]),
    AuthorizationPoliciesModule,
  ],
  providers: [SupplyItemsService],
  controllers: [SupplyItemsController],
  exports: [SupplyItemsService],
})
export class SupplyItemsModule {}
