
import { PartialType } from '@nestjs/swagger';
import { CreateAuthorizationPolicyDto } from './create-authorization-policy.dto.js';

export class UpdateAuthorizationPolicyDto extends PartialType(
  CreateAuthorizationPolicyDto,
) {}
