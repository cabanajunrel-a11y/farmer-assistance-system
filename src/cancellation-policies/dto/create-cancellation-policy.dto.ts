
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsNotEmpty,
  IsDateString,
  IsBoolean,
  IsOptional,
} from 'class-validator';

export class CreateCancellationPolicyDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the assistance program this policy belongs to',
  })
  @IsInt()
  programId: number;

  @ApiProperty({
    example: 'Applicants may cancel their request before distribution.',
    description: 'Cancellation policy details',
  })
  @IsString()
  @IsNotEmpty()
  policyText: string;

  @ApiProperty({
    example: '2026-01-01',
    description: 'Date when the policy takes effect',
    format: 'date',
  })
  @IsDateString()
  effectiveDate: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the cancellation policy is active',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
