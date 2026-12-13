
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';

import type { Request } from 'express';

import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { FeedbackService } from './feedback.service.js';
import { CreateFeedbackDto } from './dto/create-feedback.dto.js';
import { UpdateFeedbackDto } from './dto/update-feedback.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    roleId: number;
  };
}

@ApiTags('Feedback')
@ApiBearerAuth()
@Controller('feedback')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class FeedbackController {
  constructor(
    private readonly feedbackService: FeedbackService,
  ) {}

  @Post()
  @Permissions('feedback.create')
  @ApiOperation({ summary: 'Submit feedback' })
  create(
    @Body() createDto: CreateFeedbackDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.feedbackService.create(createDto, req.user.userId);
  }

  @Get()
  @Permissions('feedback.view')
  @ApiOperation({ summary: 'Get all feedback' })
  findAll() {
    return this.feedbackService.findAll();
  }

  @Get(':id')
  @Permissions('feedback.view')
  @ApiOperation({ summary: 'Get feedback by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.feedbackService.findOne(id);
  }

  @Patch(':id')
  @Permissions('feedback.update')
  @ApiOperation({ summary: 'Update feedback' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateFeedbackDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.feedbackService.update(id, updateDto, req.user.userId);
  }

  @Delete(':id')
  @Permissions('feedback.delete')
  @ApiOperation({ summary: 'Delete feedback' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.feedbackService.remove(id, req.user.userId);
  }
}
