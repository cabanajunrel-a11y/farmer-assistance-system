
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthorizationPolicy } from './authorization-policy.entity.js';
import { AuthorizationPoliciesService } from './authorization-policies.service.js';
import { AuthorizationPoliciesController } from './authorization-policies.controller.js';
import { PermissionsGuard } from './permissions/permissions.guard.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([AuthorizationPolicy]),
  ],

  providers: [
    AuthorizationPoliciesService,
    PermissionsGuard,
  ],

  controllers: [
    AuthorizationPoliciesController,
  ],

  exports: [
    AuthorizationPoliciesService,
    PermissionsGuard,
  ],
})
export class AuthorizationPoliciesModule {}
