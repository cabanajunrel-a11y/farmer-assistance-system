
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { AssistanceRequestsService } from './assistance-requests.service.js';
import { CreateAssistanceRequestDto } from './dto/create-assistance-request.dto.js';
import { UpdateAssistanceRequestDto } from './dto/update-assistance-request.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

@ApiTags('Assistance Requests')
@ApiBearerAuth()
@Controller('assistance-requests')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class AssistanceRequestsController {
  constructor(
    private readonly assistanceRequestsService: AssistanceRequestsService,
  ) {}

  @Post()
  @Permissions('assistance_requests.create')
  @ApiOperation({ summary: 'Create a new assistance request' })
  @ApiResponse({ status: 201, description: 'Request created successfully' })
  create(
    @Body() createDto: CreateAssistanceRequestDto,
    @Req() request: { user: { userId: number } },
  ) {
    return this.assistanceRequestsService.create(
      createDto,
      request.user.userId,
    );
  }

  @Get()
  @Permissions('assistance_requests.view')
  @ApiOperation({ summary: 'Get all assistance requests' })
  findAll() {
    return this.assistanceRequestsService.findAll();
  }

  @Get(':id')
  @Permissions('assistance_requests.view')
  @ApiOperation({ summary: 'Get assistance request by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.assistanceRequestsService.findOne(id);
  }

  @Patch(':id')
  @Permissions('assistance_requests.update')
  @ApiOperation({ summary: 'Update assistance request' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateAssistanceRequestDto,
    @Req() request: { user: { userId: number } },
  ) {
    return this.assistanceRequestsService.update(
      id,
      updateDto,
      request.user.userId,
    );
  }

  @Delete(':id')
  @Permissions('assistance_requests.delete')
  @ApiOperation({ summary: 'Delete assistance request' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() request: { user: { userId: number } },
  ) {
    return this.assistanceRequestsService.remove(
      id,
      request.user.userId,
    );
  }
}
