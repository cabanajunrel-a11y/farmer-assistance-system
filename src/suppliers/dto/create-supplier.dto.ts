
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  MaxLength,
} from 'class-validator';

export class CreateSupplierDto {
  @ApiProperty({
    example: 'Davao Agricultural Supplies',
    description: 'Name of the supplier',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({
    example: 'Juan Dela Cruz',
    description: 'Name of the supplier contact person',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  contactPerson?: string;

  @ApiPropertyOptional({
    example: '09123456789',
    description: 'Supplier contact number',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  contactNo?: string;

  @ApiPropertyOptional({
    example: 'Davao City, Philippines',
    description: 'Supplier business address',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  address?: string;

  @ApiPropertyOptional({
    example: 'supplier@example.com',
    description: 'Supplier email address',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  email?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the supplier is active',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
