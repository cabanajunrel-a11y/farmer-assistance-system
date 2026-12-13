
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { StockMovementsService } from './stock-movements.service.js';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

@ApiTags('Stock Movements')
@ApiBearerAuth()
@Controller('stock-movements')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class StockMovementsController {
  constructor(
    private readonly stockMovementsService: StockMovementsService,
  ) {}

  @Post()
  @Permissions('stock_movements.create')
  @ApiOperation({ summary: 'Record a stock movement' })
  create(
    @Body() createDto: CreateStockMovementDto,
    @Req() request: { user: { userId: number } },
  ) {
    return this.stockMovementsService.create(
      createDto,
      request.user.userId,
    );
  }

  @Get()
  @Permissions('stock_movements.view')
  @ApiOperation({ summary: 'Get all stock movements' })
  findAll() {
    return this.stockMovementsService.findAll();
  }

  @Get(':id')
  @Permissions('stock_movements.view')
  @ApiOperation({ summary: 'Get stock movement by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.stockMovementsService.findOne(id);
  }
}
