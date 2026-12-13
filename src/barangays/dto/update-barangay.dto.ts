
import { PartialType } from '@nestjs/swagger';
import { CreateBarangayDto } from './create-barangay.dto.js';

export class UpdateBarangayDto extends PartialType(CreateBarangayDto) {}
