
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

import { DistributionItemsService } from './distribution-items.service.js';
import { CreateDistributionItemDto } from './dto/create-distribution-item.dto.js';
import { UpdateDistributionItemDto } from './dto/update-distribution-item.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

@ApiTags('Distribution Items')
@ApiBearerAuth()
@Controller('distribution-items')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class DistributionItemsController {
  constructor(
    private readonly distributionItemsService: DistributionItemsService,
  ) {}

  @Post()
  @Permissions('distribution_items.create')
  @ApiOperation({ summary: 'Release supplies through a distribution item' })
  create(@Body() createDto: CreateDistributionItemDto) {
    return this.distributionItemsService.create(createDto);
  }

  @Get()
  @Permissions('distribution_items.view')
  @ApiOperation({ summary: 'Get all distribution items' })
  findAll() {
    return this.distributionItemsService.findAll();
  }

  @Get(':id')
  @Permissions('distribution_items.view')
  @ApiOperation({ summary: 'Get distribution item by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.distributionItemsService.findOne(id);
  }

  @Patch(':id')
  @Permissions('distribution_items.update')
  @ApiOperation({ summary: 'Update distribution item' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateDistributionItemDto,
  ) {
    return this.distributionItemsService.update(id, updateDto);
  }

  @Delete(':id')
  @Permissions('distribution_items.delete')
  @ApiOperation({ summary: 'Delete distribution item' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.distributionItemsService.remove(id);
  }
}
