
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsNotEmpty,
  IsOptional,
  IsIn,
  MaxLength,
  IsPositive,
} from 'class-validator';

export class CreateStockMovementDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the supply item affected by this stock movement',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  supplyItemId: number;

  @ApiPropertyOptional({
    example: 1,
    description: 'ID of the related distribution, if applicable',
    minimum: 1,
  })
  @IsOptional()
  @IsInt()
  @IsPositive()
  distributionId?: number;

  @ApiProperty({
    example: 'IN',
    description: 'Type of stock movement',
    enum: ['IN', 'OUT'],
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @IsIn(['IN', 'OUT'])
  movementType: string;

  @ApiProperty({
    example: 50,
    description: 'Quantity added to or deducted from stock',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  quantity: number;

  @ApiPropertyOptional({
    example: 'New fertilizer stock received from supplier.',
    description: 'Additional remarks about the stock movement',
    maxLength: 200,
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  remarks?: string;
}
