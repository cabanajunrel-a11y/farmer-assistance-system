
import { PartialType } from '@nestjs/swagger';
import { CreateRequestItemDto } from './create-request-item.dto.js';

export class UpdateRequestItemDto extends PartialType(
  CreateRequestItemDto,
) {}
