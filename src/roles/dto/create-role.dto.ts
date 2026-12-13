
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({
    example: 'admin',
    description: 'Name of the user role',
    maxLength: 30,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  name: string;

  @ApiPropertyOptional({
    example: 'Administrator with full system access.',
    description: 'Description of the role',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  description?: string;
}
