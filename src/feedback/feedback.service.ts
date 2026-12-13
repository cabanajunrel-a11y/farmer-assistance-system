
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Feedback } from './feedback.entity.js';
import { AssistanceRequest } from '../assistance-requests/assistance-request.entity.js';

import { CreateFeedbackDto } from './dto/create-feedback.dto.js';
import { UpdateFeedbackDto } from './dto/update-feedback.dto.js';

import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

@Injectable()
export class FeedbackService {
  constructor(
    @InjectRepository(Feedback)
    private readonly feedbackRepository: Repository<Feedback>,

    @InjectRepository(AssistanceRequest)
    private readonly requestsRepository: Repository<AssistanceRequest>,

    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createDto: CreateFeedbackDto, userId: number) {
    const request = await this.requestsRepository.findOne({
      where: { id: createDto.requestId },
    });

    if (!request) {
      throw new NotFoundException(
        'The specified assistance request does not exist',
      );
    }

    const feedback = this.feedbackRepository.create(createDto);
    const savedFeedback = await this.feedbackRepository.save(feedback);

    await this.auditLogsService.record(
      userId,
      'CREATE',
      'feedback',
      savedFeedback.id,
    );

    return savedFeedback;
  }

  async findAll() {
    return await this.feedbackRepository.find();
  }

  async findOne(id: number) {
    const feedback = await this.feedbackRepository.findOne({
      where: { id },
    });

    if (!feedback) {
      throw new NotFoundException('Feedback not found');
    }

    return feedback;
  }

  async update(id: number, updateDto: UpdateFeedbackDto, userId: number) {
    const feedback = await this.findOne(id);

    if (updateDto.requestId !== undefined) {
      const request = await this.requestsRepository.findOne({
        where: { id: updateDto.requestId },
      });

      if (!request) {
        throw new NotFoundException(
          'The specified assistance request does not exist',
        );
      }
    }

    Object.assign(feedback, updateDto);

    const updatedFeedback = await this.feedbackRepository.save(feedback);

    await this.auditLogsService.record(
      userId,
      'UPDATE',
      'feedback',
      updatedFeedback.id,
    );

    return updatedFeedback;
  }

  async remove(id: number, userId: number) {
    const feedback = await this.findOne(id);

    await this.feedbackRepository.remove(feedback);

    await this.auditLogsService.record(
      userId,
      'DELETE',
      'feedback',
      id,
    );

    return {
      message: 'Feedback deleted successfully',
    };
  }
}
