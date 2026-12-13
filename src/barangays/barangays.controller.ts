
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

import { BarangaysService } from './barangays.service.js';
import { CreateBarangayDto } from './dto/create-barangay.dto.js';
import { UpdateBarangayDto } from './dto/update-barangay.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    roleId: number;
  };
}

@ApiTags('Barangays')
@ApiBearerAuth()
@Controller('barangays')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class BarangaysController {
  constructor(private readonly barangaysService: BarangaysService) {}

  @Post()
  @Permissions('barangays.create')
  @ApiOperation({ summary: 'Create a new barangay' })
  @ApiResponse({ status: 201, description: 'Barangay created successfully' })
  create(
    @Body() createBarangayDto: CreateBarangayDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.barangaysService.create(createBarangayDto, req.user.userId);
  }

  @Get()
  @Permissions('barangays.view')
  @ApiOperation({ summary: 'Get all barangays' })
  findAll() {
    return this.barangaysService.findAll();
  }

  @Get(':id')
  @Permissions('barangays.view')
  @ApiOperation({ summary: 'Get barangay by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.barangaysService.findOne(id);
  }

  @Patch(':id')
  @Permissions('barangays.update')
  @ApiOperation({ summary: 'Update barangay information' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateData: UpdateBarangayDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.barangaysService.update(id, updateData, req.user.userId);
  }

  @Delete(':id')
  @Permissions('barangays.delete')
  @ApiOperation({ summary: 'Delete a barangay' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.barangaysService.remove(id, req.user.userId);
  }
}
