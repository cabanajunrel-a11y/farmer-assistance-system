
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Feedback } from './feedback.entity.js';
import { FeedbackService } from './feedback.service.js';
import { FeedbackController } from './feedback.controller.js';

import { AssistanceRequest } from '../assistance-requests/assistance-request.entity.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';
import { AuditLogsModule } from '../audit-logs/audit-logs.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Feedback,
      AssistanceRequest,
    ]),
    AuthorizationPoliciesModule,
    AuditLogsModule,
  ],
  providers: [FeedbackService],
  controllers: [FeedbackController],
  exports: [FeedbackService],
})
export class FeedbackModule {}
