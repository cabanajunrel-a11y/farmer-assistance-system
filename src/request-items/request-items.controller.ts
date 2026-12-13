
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
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { RequestItemsService } from './request-items.service.js';
import { CreateRequestItemDto } from './dto/create-request-item.dto.js';
import { UpdateRequestItemDto } from './dto/update-request-item.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

@ApiTags('Request Items')
@ApiBearerAuth()
@Controller('request-items')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class RequestItemsController {
  constructor(
    private readonly requestItemsService: RequestItemsService,
  ) {}

  @Post()
  @Permissions('request_items.create')
  @ApiOperation({ summary: 'Create a new request item' })
  @ApiResponse({ status: 201, description: 'Request item created successfully' })
  create(@Body() createDto: CreateRequestItemDto) {
    return this.requestItemsService.create(createDto);
  }

  @Get()
  @Permissions('request_items.view')
  @ApiOperation({ summary: 'Get all request items' })
  findAll() {
    return this.requestItemsService.findAll();
  }

  @Get(':id')
  @Permissions('request_items.view')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.requestItemsService.findOne(id);
  }

  @Patch(':id')
  @Permissions('request_items.update')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateRequestItemDto,
  ) {
    return this.requestItemsService.update(id, updateDto);
  }

  @Delete(':id')
  @Permissions('request_items.delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.requestItemsService.remove(id);
  }
}
