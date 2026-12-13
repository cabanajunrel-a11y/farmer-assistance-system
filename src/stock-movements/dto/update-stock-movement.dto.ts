
import { PartialType } from '@nestjs/swagger';
import { CreateStockMovementDto } from './create-stock-movement.dto.js';

export class UpdateStockMovementDto extends PartialType(
  CreateStockMovementDto,
) {}
