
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

import type { Request } from 'express';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { AssistanceProgramsService } from './assistance-programs.service.js';
import { CreateAssistanceProgramDto } from './dto/create-assistance-program.dto.js';
import { UpdateAssistanceProgramDto } from './dto/update-assistance-program.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { Permissions } from '../authorization-policies/permissions/permissions.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    roleId: number;
  };
}

@ApiTags('Assistance Programs')
@ApiBearerAuth()
@Controller('assistance-programs')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class AssistanceProgramsController {
  constructor(
    private readonly assistanceProgramsService: AssistanceProgramsService,
  ) {}

  @Post()
  @Permissions('assistance_programs.create')
  @ApiOperation({ summary: 'Create a new assistance program' })
  @ApiResponse({ status: 201, description: 'Program created successfully' })
  create(
    @Body() createDto: CreateAssistanceProgramDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.assistanceProgramsService.create(createDto, req.user.userId);
  }

  @Get()
  @Permissions('assistance_programs.view')
  @ApiOperation({ summary: 'Get all assistance programs' })
  findAll() {
    return this.assistanceProgramsService.findAll();
  }

  @Get(':id')
  @Permissions('assistance_programs.view')
  @ApiOperation({ summary: 'Get assistance program by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.assistanceProgramsService.findOne(id);
  }

  @Patch(':id')
  @Permissions('assistance_programs.update')
  @ApiOperation({ summary: 'Update assistance program' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateAssistanceProgramDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.assistanceProgramsService.update(
      id, updateDto, req.user.userId,
    );
  }

  @Delete(':id')
  @Permissions('assistance_programs.delete')
  @ApiOperation({ summary: 'Delete assistance program' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.assistanceProgramsService.remove(id, req.user.userId);
  }
}
