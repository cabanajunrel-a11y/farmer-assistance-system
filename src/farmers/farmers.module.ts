
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Farmer } from './farmer.entity.js';
import { FarmersService } from './farmers.service.js';
import { FarmersController } from './farmers.controller.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';
import { AuditLogsModule } from '../audit-logs/audit-logs.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Farmer]),
    AuthorizationPoliciesModule,
    AuditLogsModule,
  ],
  providers: [FarmersService],
  controllers: [FarmersController],
  exports: [FarmersService],
})
export class FarmersModule {}
