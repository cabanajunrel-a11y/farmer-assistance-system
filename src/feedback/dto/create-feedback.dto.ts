
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsOptional,
  IsNotEmpty,
  Min,
  Max,
} from 'class-validator';

export class CreateFeedbackDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the assistance request being reviewed',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  requestId: number;

  @ApiProperty({
    example: 5,
    description: 'Feedback rating from 1 to 5',
    minimum: 1,
    maximum: 5,
  })
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @ApiPropertyOptional({
    example: 'The assistance was delivered on time. Thank you.',
    description: 'Optional feedback comments',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  comments?: string;
}
