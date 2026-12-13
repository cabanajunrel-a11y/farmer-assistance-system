
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { AuthorizationPoliciesService } from './authorization-policies.service.js';
import { CreateAuthorizationPolicyDto } from './dto/create-authorization-policy.dto.js';
import { UpdateAuthorizationPolicyDto } from './dto/update-authorization-policy.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from './permissions/permissions.guard.js';
import { Permissions } from './permissions/permissions.decorator.js';

@ApiTags('Authorization Policies')
@ApiBearerAuth()
@Controller('authorization-policies')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class AuthorizationPoliciesController {
  constructor(
    private readonly policiesService: AuthorizationPoliciesService,
  ) {}

  @Post()
  @Permissions('authorization_policies.create')
  @ApiOperation({ summary: 'Create an authorization policy' })
  create(@Body() createDto: CreateAuthorizationPolicyDto) {
    return this.policiesService.create(createDto);
  }

  @Get()
  @Permissions('authorization_policies.view')
  @ApiOperation({ summary: 'Get all authorization policies' })
  findAll() {
    return this.policiesService.findAll();
  }

  @Get(':id')
  @Permissions('authorization_policies.view')
  @ApiOperation({ summary: 'Get authorization policy by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.policiesService.findOne(id);
  }

  @Patch(':id')
  @Permissions('authorization_policies.update')
  @ApiOperation({ summary: 'Update an authorization policy' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateAuthorizationPolicyDto,
  ) {
    return this.policiesService.update(id, updateDto);
  }

  @Delete(':id')
  @Permissions('authorization_policies.delete')
  @ApiOperation({ summary: 'Delete an authorization policy' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.policiesService.remove(id);
  }
}
