
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CancellationPolicy } from './cancellation-policy.entity.js';
import { CancellationPoliciesService } from './cancellation-policies.service.js';
import { CancellationPoliciesController } from './cancellation-policies.controller.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';
import { AuditLogsModule } from '../audit-logs/audit-logs.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([CancellationPolicy]),
    AuthorizationPoliciesModule,
    AuditLogsModule,
  ],
  providers: [CancellationPoliciesService],
  controllers: [CancellationPoliciesController],
  exports: [CancellationPoliciesService],
})
export class CancellationPoliciesModule {}
