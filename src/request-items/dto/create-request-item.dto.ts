
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsPositive,
  Min,
  IsOptional,
} from 'class-validator';

export class CreateRequestItemDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the assistance request',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  requestId: number;

  @ApiProperty({
    example: 1,
    description: 'ID of the supply item requested',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  supplyItemId: number;

  @ApiProperty({
    example: 10,
    description: 'Quantity requested by the farmer',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  quantityRequested: number;

  @ApiPropertyOptional({
    example: 10,
    description: 'Quantity approved by the authorized reviewer',
    minimum: 0,
    default: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  quantityApproved?: number;
}
