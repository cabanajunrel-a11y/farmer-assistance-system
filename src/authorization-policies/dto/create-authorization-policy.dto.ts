
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  MaxLength,
} from 'class-validator';

export class CreateAuthorizationPolicyDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the role receiving this permission',
  })
  @IsInt()
  roleId: number;

  @ApiProperty({
    example: 'farmers.create',
    description: 'Permission identifier',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  permissionName: string;

  @ApiPropertyOptional({
    example: 'Allows the user to register new farmers.',
    description: 'Description of the permission',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  description?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether this permission is granted to the role',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isGranted?: boolean;
}
