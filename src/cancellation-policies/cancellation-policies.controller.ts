
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';

import type { Request } from 'express';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { CancellationPoliciesService } from './cancellation-policies.service.js';
import { CreateCancellationPolicyDto } from './dto/create-cancellation-policy.dto.js';
import { UpdateCancellationPolicyDto } from './dto/update-cancellation-policy.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    roleId: number;
  };
}

@ApiTags('Cancellation Policies')
@ApiBearerAuth()
@Controller('cancellation-policies')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class CancellationPoliciesController {
  constructor(
    private readonly cancellationPoliciesService: CancellationPoliciesService,
  ) {}

  @Post()
  @Permissions('cancellation_policies.create')
  @ApiOperation({ summary: 'Create a cancellation policy' })
  @ApiResponse({ status: 201, description: 'Policy created successfully' })
  create(
    @Body() createDto: CreateCancellationPolicyDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.cancellationPoliciesService.create(
      createDto, req.user.userId,
    );
  }

  @Get()
  @Permissions('cancellation_policies.view')
  @ApiOperation({ summary: 'Get all cancellation policies' })
  findAll() {
    return this.cancellationPoliciesService.findAll();
  }

  @Get(':id')
  @Permissions('cancellation_policies.view')
  @ApiOperation({ summary: 'Get cancellation policy by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cancellationPoliciesService.findOne(id);
  }

  @Patch(':id')
  @Permissions('cancellation_policies.update')
  @ApiOperation({ summary: 'Update cancellation policy' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCancellationPolicyDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.cancellationPoliciesService.update(
      id, updateDto, req.user.userId,
    );
  }

  @Delete(':id')
  @Permissions('cancellation_policies.delete')
  @ApiOperation({ summary: 'Delete cancellation policy' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.cancellationPoliciesService.remove(id, req.user.userId);
  }
}
