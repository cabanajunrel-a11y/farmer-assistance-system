
import {
  IsInt,
  IsString,
  IsNotEmpty,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateAuditLogDto {
  @IsInt()
  @Min(1)
  userId: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  action: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  entity: string;

  @IsInt()
  @Min(1)
  entityId: number;
}
