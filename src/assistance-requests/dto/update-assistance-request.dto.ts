
import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsInt,
  IsIn,
  MaxLength,
} from 'class-validator';

export class UpdateAssistanceRequestDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'ID of the farmer',
  })
  @IsOptional()
  @IsInt()
  farmerId?: number;

  @ApiPropertyOptional({
    example: 1,
    description: 'ID of the assistance program',
  })
  @IsOptional()
  @IsInt()
  programId?: number;

  @ApiPropertyOptional({
    example: 'Approved',
    description: 'Current status of the assistance request',
    enum: ['Pending', 'Approved', 'Rejected', 'Cancelled', 'Completed'],
  })
  @IsOptional()
  @IsIn([
    'Pending',
    'Approved',
    'Rejected',
    'Cancelled',
    'Completed',
  ])
  status?: string;

  @ApiPropertyOptional({
    example: 'Request approved for fertilizer assistance.',
    description: 'Additional remarks about the request',
    maxLength: 225,
  })
  @IsOptional()
  @IsString()
  @MaxLength(225)
  remarks?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'ID of the user who reviewed the request',
  })
  @IsOptional()
  @IsInt()
  reviewedBy?: number;
}
