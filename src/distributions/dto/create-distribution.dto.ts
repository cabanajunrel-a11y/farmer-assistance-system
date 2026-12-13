
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  IsDateString,
  IsPositive,
} from 'class-validator';

export class CreateDistributionDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the assistance request being released',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  releaseId: number;

  @ApiProperty({
    example: 3,
    description: 'ID of the user performing the distribution',
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  releaseBy: number;

  @ApiProperty({
    example: 'distributions.create',
    description: 'Permission name required to perform the distribution',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  permissionName: string;

  @ApiPropertyOptional({
    example: '2026-12-13T09:00:00.000Z',
    description: 'Date and time of distribution (ISO 8601)',
    format: 'date-time',
  })
  @IsOptional()
  @IsDateString()
  distributedAt?: string;

  @ApiPropertyOptional({
    example: 'Fertilizer assistance released to the farmer.',
    description: 'Additional distribution remarks',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  remarks?: string;
}
