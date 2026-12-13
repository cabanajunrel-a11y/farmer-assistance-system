
import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';

export class CreateBarangayDto {
  @ApiProperty({
    example: 'San Isidro',
    description: 'Name of the barangay',
    maxLength: 80,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  name: string;

  @ApiProperty({
    example: 'Davao City',
    description: 'Municipality or city where the barangay belongs',
    maxLength: 80,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  municipality: string;
}
