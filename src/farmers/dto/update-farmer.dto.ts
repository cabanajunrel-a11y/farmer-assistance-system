
import { PartialType } from '@nestjs/swagger';
import { CreateFarmerDto } from './create-farmer.dto.js';

export class UpdateFarmerDto extends PartialType(CreateFarmerDto) {}
