
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Distribution } from './distribution.entity.js';
import { DistributionsService } from './distributions.service.js';
import { DistributionsController } from './distributions.controller.js';

import { AuthorizationPoliciesModule } from '../authorization-policies/authorization-policies.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Distribution]),
    AuthorizationPoliciesModule,
  ],
  providers: [DistributionsService],
  controllers: [DistributionsController],
  exports: [DistributionsService],
})
export class DistributionsModule {}
