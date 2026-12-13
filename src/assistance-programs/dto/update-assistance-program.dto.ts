
import { PartialType } from '@nestjs/swagger';
import { CreateAssistanceProgramDto } from './create-assistance-program.dto.js';

export class UpdateAssistanceProgramDto extends PartialType(
  CreateAssistanceProgramDto,
) {}

