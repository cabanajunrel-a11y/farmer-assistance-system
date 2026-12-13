
import {
  IsInt,
  IsString,
  IsNotEmpty,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsDate,
  MaxLength,
  Min,
  Max,
} from 'class-validator';

import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateFarmerDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the barangay where the farmer is registered.',
  })
  @IsInt()
  barangayId: number;

  @ApiProperty({
    example: 'FAR-2026-001',
    maxLength: 30,
    description: 'Unique farmer registration number.',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  farmerNo: string;

  @ApiProperty({
    example: 'Juan',
    maxLength: 60,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  firstName: string;

  @ApiProperty({
    example: 'Dela Cruz',
    maxLength: 60,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  lastName: string;

  @ApiProperty({
    example: '09123456789',
    maxLength: 20,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  contactNo: string;

  @ApiProperty({
    example: 2.5,
    description: 'Farm size in hectares.',
    minimum: 0,
    maximum: 9999.99,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9999.99)
  farmSizeHa: number;

  @ApiProperty({
    example: 'Rice',
    maxLength: 60,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  mainCrop: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the farmer account is active.',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({
    example: true,
    description: 'Whether the farmer has given consent.',
  })
  @IsBoolean()
  consentGiven: boolean;

  @ApiPropertyOptional({
    example: '2026-12-13T08:00:00.000Z',
    type: String,
    format: 'date-time',
    description: 'Date and time when consent was given.',
  })
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  consentAt?: Date;
}
