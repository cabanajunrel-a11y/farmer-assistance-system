
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Barangay } from './barangay.entity.js';
import { BarangaysService } from './barangays.service.js';
import { BarangaysController } from './barangays.controller.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';
import { AuditLogsModule } from '../audit-logs/audit-logs.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Barangay]),
    AuthorizationPoliciesModule,
    AuditLogsModule,
  ],
  providers: [BarangaysService],
  controllers: [BarangaysController],
  exports: [BarangaysService],
})
export class BarangaysModule {}
