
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

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { SupplyItemsService } from './supply-items.service.js';
import { CreateSupplyItemDto } from './dto/create-supply-item.dto.js';
import { UpdateSupplyItemDto } from './dto/update-supply-item.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

@ApiTags('Supply Items')
@ApiBearerAuth()
@Controller('supply-items')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class SupplyItemsController {
  constructor(
    private readonly supplyItemsService: SupplyItemsService,
  ) {}

  @Post()
  @Permissions('supply_items.create')
  @ApiOperation({ summary: 'Create a new supply item' })
  @ApiResponse({ status: 201, description: 'Supply item created successfully' })
  create(
    @Body() createDto: CreateSupplyItemDto,
    @Req() request: { user: { userId: number } },
  ) {
    return this.supplyItemsService.create(
      createDto,
      request.user.userId,
    );
  }

  @Get()
  @Permissions('supply_items.view')
  @ApiOperation({ summary: 'Get all supply items' })
  findAll() {
    return this.supplyItemsService.findAll();
  }

  @Get(':id')
  @Permissions('supply_items.view')
  @ApiOperation({ summary: 'Get supply item by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.supplyItemsService.findOne(id);
  }

  @Patch(':id')
  @Permissions('supply_items.update')
  @ApiOperation({ summary: 'Update supply item' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateSupplyItemDto,
    @Req() request: { user: { userId: number } },
  ) {
    return this.supplyItemsService.update(
      id,
      updateDto,
      request.user.userId,
    );
  }

  @Delete(':id')
  @Permissions('supply_items.delete')
  @ApiOperation({ summary: 'Delete supply item' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() request: { user: { userId: number } },
  ) {
    return this.supplyItemsService.remove(
      id,
      request.user.userId,
    );
  }
}
