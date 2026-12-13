
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuditLog } from './audit-log.entity.js';
import { AuditLogsService } from './audit-logs.service.js';
import { AuditLogsController } from './audit-logs.controller.js';

import { User } from '../users/user.entity.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AuditLog,
      User,
    ]),
    AuthorizationPoliciesModule,
  ],
  providers: [AuditLogsService],
  controllers: [AuditLogsController],
  exports: [AuditLogsService],
})
export class AuditLogsModule {}
