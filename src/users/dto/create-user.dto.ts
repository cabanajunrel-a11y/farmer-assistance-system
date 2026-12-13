
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
  Min,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the user role',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  roleId: number;

  @ApiProperty({
    example: 'Juan Dela Cruz',
    description: 'Full name of the user',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  fullName: string;

  @ApiProperty({
    example: 'juan@example.com',
    description: 'User email address',
    maxLength: 120,
  })
  @IsEmail()
  @MaxLength(120)
  email: string;

  @ApiProperty({
    example: 'StrongPass123!',
    description: 'User password (minimum 8 characters, maximum 72)',
    minLength: 8,
    maxLength: 72,
    format: 'password',
  })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;
}
