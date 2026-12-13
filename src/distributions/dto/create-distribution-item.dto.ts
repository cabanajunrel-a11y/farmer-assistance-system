
import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsPositive,
} from 'class-validator';

export class CreateDistributionItemDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the distribution record',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  distributionId: number;

  @ApiProperty({
    example: 1,
    description: 'ID of the supply item being released',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  supplyItemId: number;

  @ApiProperty({
    example: 5,
    description: 'Quantity of supplies released',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  quantityRelease: number;
}
