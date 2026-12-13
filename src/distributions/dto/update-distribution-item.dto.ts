import { PartialType } from '@nestjs/swagger';
import { CreateDistributionItemDto } from './create-distribution-item.dto.js';

export class UpdateDistributionItemDto extends PartialType(
  CreateDistributionItemDto,
) {}