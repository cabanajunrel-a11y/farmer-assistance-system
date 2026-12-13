
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AssistanceRequest } from './assistance-request.entity.js';
import { AssistanceRequestsService } from './assistance-requests.service.js';
import { AssistanceRequestsController } from './assistance-requests.controller.js';

import { AuditLog } from '../audit-logs/audit-log.entity.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AssistanceRequest,
      AuditLog,
    ]),
    AuthorizationPoliciesModule,
  ],
  providers: [AssistanceRequestsService],
  controllers: [AssistanceRequestsController],
  exports: [AssistanceRequestsService],
})
export class AssistanceRequestsModule {}
