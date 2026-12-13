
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
  Req,
} from '@nestjs/common';

import type { Request } from 'express';

import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { SuppliersService } from './suppliers.service.js';
import { CreateSupplierDto } from './dto/create-supplier.dto.js';
import { UpdateSupplierDto } from './dto/update-supplier.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    roleId: number;
  };
}

@ApiTags('Suppliers')
@ApiBearerAuth()
@Controller('suppliers')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class SuppliersController {
  constructor(
    private readonly suppliersService: SuppliersService,
  ) {}

  @Post()
  @Permissions('suppliers.create')
  @ApiOperation({ summary: 'Create a supplier' })
  create(
    @Body() createDto: CreateSupplierDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.suppliersService.create(createDto, req.user.userId);
  }

  @Get()
  @Permissions('suppliers.view')
  @ApiOperation({ summary: 'Get all suppliers' })
  findAll() {
    return this.suppliersService.findAll();
  }

  @Get(':id')
  @Permissions('suppliers.view')
  @ApiOperation({ summary: 'Get supplier by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.suppliersService.findOne(id);
  }

  @Patch(':id')
  @Permissions('suppliers.update')
  @ApiOperation({ summary: 'Update supplier information' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateSupplierDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.suppliersService.update(
      id,
      updateDto,
      req.user.userId,
    );
  }

  @Delete(':id')
  @Permissions('suppliers.delete')
  @ApiOperation({ summary: 'Delete supplier' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.suppliersService.remove(id, req.user.userId);
  }
}
