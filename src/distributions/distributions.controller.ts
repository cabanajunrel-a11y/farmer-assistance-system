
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

import { DistributionsService } from './distributions.service.js';
import { CreateDistributionDto } from './dto/create-distribution.dto.js';
import { UpdateDistributionDto } from './dto/update-distribution.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

@ApiTags('Distributions')
@ApiBearerAuth()
@Controller('distributions')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class DistributionsController {
  constructor(
    private readonly distributionsService: DistributionsService,
  ) {}

  @Post()
  @Permissions('distributions.create')
  @ApiOperation({ summary: 'Create a distribution record' })
  create(@Body() createDto: CreateDistributionDto) {
    return this.distributionsService.create(createDto);
  }

  @Get()
  @Permissions('distributions.view')
  @ApiOperation({ summary: 'Get all distributions' })
  findAll() {
    return this.distributionsService.findAll();
  }

  @Get(':id')
  @Permissions('distributions.view')
  @ApiOperation({ summary: 'Get distribution by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.distributionsService.findOne(id);
  }

  @Patch(':id')
  @Permissions('distributions.update')
  @ApiOperation({ summary: 'Update distribution record' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateDistributionDto,
  ) {
    return this.distributionsService.update(id, updateDto);
  }

  @Delete(':id')
  @Permissions('distributions.delete')
  @ApiOperation({ summary: 'Delete distribution record' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.distributionsService.remove(id);
  }
}
