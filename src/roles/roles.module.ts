
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Role } from './role.entity.js';
import { RolesService } from './roles.service.js';
import { RolesController } from './roles.controller.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Role]),
    AuthorizationPoliciesModule,
  ],
  providers: [RolesService],
  controllers: [RolesController],
  exports: [RolesService],
})
export class RolesModule {}
