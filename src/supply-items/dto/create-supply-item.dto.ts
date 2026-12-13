
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsBoolean,
  IsOptional,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateSupplyItemDto {
  @ApiProperty({
    example: 'Urea Fertilizer',
    description: 'Name of the supply item',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiProperty({
    example: 'Fertilizer',
    description: 'Category of the supply item',
    maxLength: 20,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  category: string;

  @ApiProperty({
    example: 'sack',
    description: 'Unit used to measure the supply item',
    maxLength: 30,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  unit: string;

  @ApiPropertyOptional({
    example: 150,
    description: 'Current quantity available in stock',
    minimum: 0,
    default: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  quantityOnHand?: number;

  @ApiPropertyOptional({
    example: 20,
    description: 'Minimum stock level before replenishment is needed',
    minimum: 0,
    default: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  reorderLevel?: number;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the supply item is active',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
