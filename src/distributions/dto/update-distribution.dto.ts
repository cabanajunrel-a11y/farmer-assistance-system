import { PartialType } from '@nestjs/swagger';
import { CreateDistributionDto } from './create-distribution.dto.js';

export class UpdateDistributionDto extends PartialType(
  CreateDistributionDto,
) {}