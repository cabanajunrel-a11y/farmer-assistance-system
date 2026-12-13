
import { PartialType } from '@nestjs/swagger';
import { CreateFeedbackDto } from './create-feedback.dto.js';

export class UpdateFeedbackDto extends PartialType(CreateFeedbackDto) {}
