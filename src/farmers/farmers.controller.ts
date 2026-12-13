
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

import { FarmersService } from './farmers.service.js';
import { CreateFarmerDto } from './dto/create-farmer.dto.js';
import { UpdateFarmerDto } from './dto/update-farmer.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    roleId: number;
  };
}

@ApiTags('Farmers')
@ApiBearerAuth()
@Controller('farmers')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class FarmersController {
  constructor(private readonly farmersService: FarmersService) {}

  @Post()
  @Permissions('farmers.create')
  @ApiOperation({ summary: 'Register a new farmer' })
  @ApiResponse({ status: 201, description: 'Farmer registered successfully' })
  create(
    @Body() createFarmerDto: CreateFarmerDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.farmersService.create(createFarmerDto, req.user.userId);
  }

  @Get()
  @Permissions('farmers.view')
  @ApiOperation({ summary: 'Get all farmers' })
  findAll() {
    return this.farmersService.findAll();
  }

  @Get(':id')
  @Permissions('farmers.view')
  @ApiOperation({ summary: 'Get farmer by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.farmersService.findOne(id);
  }

  @Patch(':id')
  @Permissions('farmers.update')
  @ApiOperation({ summary: 'Update farmer information' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateData: UpdateFarmerDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.farmersService.update(id, updateData, req.user.userId);
  }

  @Delete(':id')
  @Permissions('farmers.delete')
  @ApiOperation({ summary: 'Delete farmer' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.farmersService.remove(id, req.user.userId);
  }
}
