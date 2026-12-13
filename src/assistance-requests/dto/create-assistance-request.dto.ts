
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAssistanceRequestDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the farmer submitting the assistance request',
  })
  @IsInt()
  farmerId: number;

  @ApiProperty({
    example: 1,
    description: 'ID of the assistance program',
  })
  @IsInt()
  programId: number;

  @ApiPropertyOptional({
    example: 'Requesting fertilizer assistance for the current planting season.',
    description: 'Additional remarks about the request',
    maxLength: 225,
  })
  @IsOptional()
  @IsString()
  @MaxLength(225)
  remarks?: string;
}
