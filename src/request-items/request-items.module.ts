
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RequestItem } from './request-item.entity.js';
import { Distribution } from '../distributions/distribution.entity.js';
import { DistributionItem } from '../distributions/distribution-item.entity.js';

import { RequestItemsService } from './request-items.service.js';
import { RequestItemsController } from './request-items.controller.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      RequestItem,
      Distribution,
      DistributionItem,
    ]),
    AuthorizationPoliciesModule,
  ],
  providers: [RequestItemsService],
  controllers: [RequestItemsController],
  exports: [RequestItemsService],
})
export class RequestItemsModule {}
