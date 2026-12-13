
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AssistanceProgram } from './assistance-program.entity.js';
import { AssistanceProgramsService } from './assistance-programs.service.js';
import { AssistanceProgramsController } from './assistance-programs.controller.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';
import { AuditLogsModule } from '../audit-logs/audit-logs.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([AssistanceProgram]),
    AuthorizationPoliciesModule,
    AuditLogsModule,
  ],
  providers: [AssistanceProgramsService],
  controllers: [AssistanceProgramsController],
  exports: [AssistanceProgramsService],
})
export class AssistanceProgramsModule {}
