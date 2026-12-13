
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  MaxLength,
} from 'class-validator';

export class CreateAssistanceProgramDto {
  @ApiProperty({
    example: 'Fertilizer Assistance Program',
    description: 'Name of the assistance program',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({
    example: 'Distribution of fertilizer to qualified farmers.',
    description: 'Program description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: '2026-01-01',
    description: 'Program start date (ISO 8601 date)',
    format: 'date',
  })
  @IsDateString()
  startDate: string;

  @ApiProperty({
    example: '2026-12-31',
    description: 'Program end date (ISO 8601 date)',
    format: 'date',
  })
  @IsDateString()
  endDate: string;

  @ApiProperty({
    example: 'Active',
    description: 'Program status',
    maxLength: 15,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(15)
  status: string;
}
